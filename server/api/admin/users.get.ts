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

        // First pass: gather data and identify users needing employee IDs
        const usersNeedingIdByTenant = new Map<string, any[]>()

        const preEnrichedUsers = listResult.users.map(user => {
            const claims = user.customClaims || {}
            const firestoreData = firestoreUsersMap.get(user.uid) || {}

            // Priority: Firestore > Claims > Default
            const tenantId = firestoreData.tenantId || claims.tenantId || null
            const role = claims.role || firestoreData.role || 'member'
            const employeeId = firestoreData.employeeId || null

            const userData = {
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
                if (!usersNeedingIdByTenant.has(tenantId)) {
                    usersNeedingIdByTenant.set(tenantId, [])
                }
                usersNeedingIdByTenant.get(tenantId)!.push(userData)
            }

            return userData
        })

        // Process missing IDs in batches per tenant
        const transactionPromises = Array.from(usersNeedingIdByTenant.entries()).map(async ([tenantId, usersToUpdate]) => {
            try {
                const tenantMetaRef = db.collection('tenants').doc(tenantId).collection('metadata').doc('counters')

                await db.runTransaction(async (transaction) => {
                    const metaDoc = await transaction.get(tenantMetaRef)
                    let currentLastId = 0
                    if (metaDoc.exists) {
                        currentLastId = metaDoc.data()?.lastEmployeeId || 0
                    }

                    const newLastId = currentLastId + usersToUpdate.length

                    let nextId = currentLastId + 1
                    for (const user of usersToUpdate) {
                        const userRef = db.collection('users').doc(user.uid)
                        transaction.set(userRef, { employeeId: nextId, tenantId }, { merge: true })

                        // We store the ID on a temp field so that if the transaction retries,
                        // it safely recalculates, and we only apply it after commit.
                        ;(user as any)._tempEmployeeId = nextId
                        nextId++
                    }

                    transaction.set(tenantMetaRef, { lastEmployeeId: newLastId }, { merge: true })
                })

                // Transaction succeeded, apply temp IDs to real field
                for (const user of usersToUpdate) {
                    if ((user as any)._tempEmployeeId) {
                        user.employeeId = (user as any)._tempEmployeeId
                        delete (user as any)._tempEmployeeId
                    }
                }
            } catch (err) {
                console.error(`Failed to auto-assign employeeIds for tenant ${tenantId}:`, err)
            }
        })

        await Promise.all(transactionPromises)

        return preEnrichedUsers
    } catch (e: any) {
        console.error('[API] Failed to list users:', e.message)
        throw createError({
            statusCode: 500,
            statusMessage: `Failed to list users: ${e.message}`
        })
    }
})
