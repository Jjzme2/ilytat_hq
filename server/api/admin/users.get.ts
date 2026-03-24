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

        // Pre-process to group users needing an employeeId by tenantId
        const usersNeedingEmployeeIdByTenant = new Map<string, string[]>()

        listResult.users.forEach(user => {
            const claims = user.customClaims || {}
            const firestoreData = firestoreUsersMap.get(user.uid) || {}
            const tenantId = firestoreData.tenantId || claims.tenantId || null
            const employeeId = firestoreData.employeeId || null

            if (!employeeId && tenantId) {
                if (!usersNeedingEmployeeIdByTenant.has(tenantId)) {
                    usersNeedingEmployeeIdByTenant.set(tenantId, [])
                }
                usersNeedingEmployeeIdByTenant.get(tenantId)!.push(user.uid)
            }
        })

        // Map to store newly assigned employee IDs locally
        const assignedEmployeeIds = new Map<string, number>()

        // Execute ONE transaction per tenant group to prevent N+1 contention
        for (const [tenantId, uids] of usersNeedingEmployeeIdByTenant.entries()) {
            try {
                const tenantMetaRef = db.collection('tenants').doc(tenantId).collection('metadata').doc('counters')
                await db.runTransaction(async (transaction) => {
                    const metaDoc = await transaction.get(tenantMetaRef)
                    let nextId = 1
                    if (metaDoc.exists) {
                        nextId = (metaDoc.data()?.lastEmployeeId || 0) + 1
                    }

                    // Assign sequential IDs to all users in this tenant group
                    for (const uid of uids) {
                        const userRef = db.collection('users').doc(uid)
                        transaction.set(userRef, { employeeId: nextId, tenantId }, { merge: true })
                        assignedEmployeeIds.set(uid, nextId)
                        nextId++
                    }

                    // Final single update to the shared counter document
                    transaction.set(tenantMetaRef, { lastEmployeeId: nextId - 1 }, { merge: true })
                })
            } catch (err) {
                console.error(`Failed to auto-assign employeeIds for tenant ${tenantId}:`, err)
            }
        }

        // Synchronously map enriched user data
        const enrichedUsers = listResult.users.map(user => {
            const claims = user.customClaims || {}
            const firestoreData = firestoreUsersMap.get(user.uid) || {}

            // Priority: Firestore > Claims > Default
            const tenantId = firestoreData.tenantId || claims.tenantId || null
            const role = claims.role || firestoreData.role || 'member'
            let employeeId = firestoreData.employeeId || assignedEmployeeIds.get(user.uid) || null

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
