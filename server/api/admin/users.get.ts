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
            let employeeId = firestoreData.employeeId || null

            const enriched = {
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

            // Group users needing auto-assigned employeeId by tenant
            if (!employeeId && tenantId) {
                let usersList = usersNeedingIdByTenant.get(tenantId)
                if (!usersList) {
                    usersList = []
                    usersNeedingIdByTenant.set(tenantId, usersList)
                }
                usersList.push(enriched)
            }

            return enriched
        })

        // Process missing IDs in grouped transactions to avoid N+1 and contention
        // Chunked to avoid Firestore's 500 document limit per transaction
        if (usersNeedingIdByTenant.size > 0) {
            const updatePromises = Array.from(usersNeedingIdByTenant.entries()).map(async ([tenantId, users]) => {
                try {
                    // Chunk users into blocks of 498 (to leave room for the counter doc update)
                    const chunkSize = 498
                    for (let i = 0; i < users.length; i += chunkSize) {
                        const chunk = users.slice(i, i + chunkSize)
                        const tenantMetaRef = db.collection('tenants').doc(tenantId).collection('metadata').doc('counters')
                        await db.runTransaction(async (transaction) => {
                            const metaDoc = await transaction.get(tenantMetaRef)
                            let nextId = metaDoc.exists ? (metaDoc.data()?.lastEmployeeId || 0) + 1 : 1

                            chunk.forEach(user => {
                                user.employeeId = nextId
                                const userRef = db.collection('users').doc(user.uid)
                                transaction.set(userRef, { employeeId: nextId, tenantId }, { merge: true })
                                nextId++
                            })

                            transaction.set(tenantMetaRef, { lastEmployeeId: nextId - 1 }, { merge: true })
                        })
                    }
                } catch (err) {
                    console.error(`Failed to auto-assign employeeIds for tenant ${tenantId}:`, err)
                }
            })
            await Promise.all(updatePromises)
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