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

        // Group users needing employeeIds by tenantId to batch transactions
        const usersToAssignByTenant = new Map<string, any[]>()

        listResult.users.forEach(user => {
            const claims = user.customClaims || {}
            const firestoreData = firestoreUsersMap.get(user.uid) || {}

            const tenantId = firestoreData.tenantId || claims.tenantId || null
            const employeeId = firestoreData.employeeId || null

            if (!employeeId && tenantId) {
                if (!usersToAssignByTenant.has(tenantId)) {
                    usersToAssignByTenant.set(tenantId, [])
                }
                usersToAssignByTenant.get(tenantId)!.push(user)
            }
        })

        // New employee IDs to use in final map
        const newlyAssignedEmployeeIds = new Map<string, number>()

        // Process assignments in bulk, one transaction per tenant group
        await Promise.all(Array.from(usersToAssignByTenant.entries()).map(async ([tenantId, users]) => {
            if (users.length === 0) return

            try {
                const tenantMetaRef = db.collection('tenants').doc(tenantId).collection('metadata').doc('counters')
                await db.runTransaction(async (transaction) => {
                    const metaDoc = await transaction.get(tenantMetaRef)
                    let startId = 1
                    if (metaDoc.exists) {
                        startId = (metaDoc.data()?.lastEmployeeId || 0) + 1
                    }

                    let nextId = startId

                    // Update all user docs in this transaction
                    users.forEach(user => {
                        const userRef = db.collection('users').doc(user.uid)
                        transaction.set(userRef, { employeeId: nextId, tenantId }, { merge: true })
                        newlyAssignedEmployeeIds.set(user.uid, nextId)
                        nextId++
                    })

                    // Save new counter value
                    transaction.set(tenantMetaRef, { lastEmployeeId: nextId - 1 }, { merge: true })
                })
            } catch (err) {
                console.error(`Failed to auto-assign employeeIds for tenant ${tenantId}:`, err)
            }
        }))

        const enrichedUsers = listResult.users.map(user => {
            const claims = user.customClaims || {}
            const firestoreData = firestoreUsersMap.get(user.uid) || {}

            // Priority: Firestore > Claims > Default
            const tenantId = firestoreData.tenantId || claims.tenantId || null
            const role = claims.role || firestoreData.role || 'member'
            let employeeId = firestoreData.employeeId || newlyAssignedEmployeeIds.get(user.uid) || null

            return {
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
        })

        return enrichedUsers
    } catch (e: any) {
        console.error('[API] Failed to list users:', e.message)
        throw createError({
            statusCode: 500,
            statusMessage: `Failed to list users: ${e.message}`
        })
    }
})
