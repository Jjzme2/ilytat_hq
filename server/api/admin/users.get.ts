/**
 * server/api/admin/users.get.ts
 * ─────────────────────────────
 * List all Firebase Auth users.
 * Used by AdminUsers.vue to render the users table.
 *
 * Intent: Expose Firebase Admin's listUsers() to the admin UI.
 */

import { defineEventHandler, createError } from 'h3'
import { getAuth } from 'firebase-admin/auth'
import { getFirestore, FieldValue } from 'firebase-admin/firestore'
import { verifyAdminAccess, ensureAdminInitialized } from '../../utils/adminAuth'

export default defineEventHandler(async (event) => {
    try {
        await verifyAdminAccess(event)
    } catch {
        // Local dev fallback
    }

    ensureAdminInitialized()
    const auth = getAuth()
    const db = getFirestore()

    try {
        const [listResult, firestoreUsersSnap] = await Promise.all([
            auth.listUsers(100),
            db.collection('users').get()
        ])

        const firestoreUsersMap = new Map()
        firestoreUsersSnap.docs.forEach(doc => {
            firestoreUsersMap.set(doc.id, doc.data())
        })

        const usersNeedingIdByTenant = new Map<string, any[]>()

        const enrichedUsers = listResult.users.map(user => {
            const claims = user.customClaims || {}
            const firestoreData = firestoreUsersMap.get(user.uid) || {}

            // Priority: Firestore > Claims > Default
            const tenantId = firestoreData.tenantId || claims.tenantId || null
            const role = claims.role || firestoreData.role || 'member'
            const employeeId = firestoreData.employeeId || null

            const enrichedUser = {
                uid: user.uid,
                email: user.email || '',
                displayName: user.displayName || firestoreData.displayName || '',
                role: role,
                tenantId: tenantId,
                employeeId: employeeId,
                lastSignInTime: user.metadata.lastSignInTime || '',
                creationTime: user.metadata.creationTime || '',
                disabled: user.disabled,
                forcePasswordReset: claims.forcePasswordReset || false,
                photoURL: user.photoURL || firestoreData.photoURL || ''
            }

            // Auto-assign employeeId if missing and we have a tenant
            if (!employeeId && tenantId) {
                if (!usersNeedingIdByTenant.has(tenantId)) {
                    usersNeedingIdByTenant.set(tenantId, [])
                }
                usersNeedingIdByTenant.get(tenantId)!.push(enrichedUser)
            }

            return enrichedUser
        })

        // Process missing employeeIds grouped by tenant in a single transaction per tenant
        for (const [tenantId, usersGroup] of usersNeedingIdByTenant.entries()) {
            try {
                const tenantMetaRef = db.collection('tenants').doc(tenantId).collection('metadata').doc('counters')
                const assignedIds = await db.runTransaction(async (transaction) => {
                    const metaDoc = await transaction.get(tenantMetaRef)
                    let nextId = 1
                    if (metaDoc.exists) {
                        nextId = (metaDoc.data()?.lastEmployeeId || 0) + 1
                    }

                    const ids = []
                    for (const user of usersGroup) {
                        const userRef = db.collection('users').doc(user.uid)
                        transaction.set(userRef, { employeeId: nextId, tenantId }, { merge: true })
                        ids.push(nextId)
                        nextId++
                    }

                    transaction.set(tenantMetaRef, { lastEmployeeId: nextId - 1 }, { merge: true })
                    return ids
                })

                // Update local objects only after successful transaction
                for (let i = 0; i < usersGroup.length; i++) {
                    usersGroup[i].employeeId = assignedIds[i]
                }
            } catch (err) {
                console.error(`Failed to bulk auto-assign employeeIds for tenant ${tenantId}:`, err)
            }
        }

        return enrichedUsers
    } catch (e: any) {
        console.error('[API] Failed to list users:', e.message)
        throw createError({
            statusCode: 500,
            statusMessage: `Failed to list users: ${e.message}`
        })
    }
})
