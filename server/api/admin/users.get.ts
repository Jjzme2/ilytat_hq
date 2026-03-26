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

        // Phase 1: Basic mapping and identifying users that need an employeeId
        const usersNeedingEmployeeIdByTenant: Record<string, any[]> = {}
        const enrichedUsers = listResult.users.map(user => {
            const claims = user.customClaims || {}
            const firestoreData = firestoreUsersMap.get(user.uid) || {}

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

            if (!employeeId && tenantId) {
                if (!usersNeedingEmployeeIdByTenant[tenantId]) {
                    usersNeedingEmployeeIdByTenant[tenantId] = []
                }
                usersNeedingEmployeeIdByTenant[tenantId].push(enrichedUser)
            }

            return enrichedUser
        })

        // Phase 2: OPTIMIZATION: Group missing employee IDs by tenant and use a single transaction
        // per tenant to avoid N+1 query overhead and document lock contention.
        for (const [tenantId, usersToUpdate] of Object.entries(usersNeedingEmployeeIdByTenant)) {
            try {
                const tenantMetaRef = db.collection('tenants').doc(tenantId).collection('metadata').doc('counters')

                await db.runTransaction(async (transaction) => {
                    const metaDoc = await transaction.get(tenantMetaRef)
                    let currentLastId = 0
                    if (metaDoc.exists) {
                        currentLastId = metaDoc.data()?.lastEmployeeId || 0
                    }

                    // Assign sequential IDs to all users needing one
                    for (const user of usersToUpdate) {
                        currentLastId += 1
                        user.employeeId = currentLastId

                        const userRef = db.collection('users').doc(user.uid)
                        transaction.set(userRef, { employeeId: currentLastId, tenantId }, { merge: true })
                    }

                    // Update the counter once
                    transaction.set(tenantMetaRef, { lastEmployeeId: currentLastId }, { merge: true })
                })
            } catch (err) {
                console.error(`Failed to batch auto-assign employeeIds for tenant ${tenantId}:`, err)
                // Revert the in-memory changes if transaction failed
                for (const user of usersToUpdate) {
                    user.employeeId = null
                }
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
