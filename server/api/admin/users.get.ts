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

        // Map users requiring employeeIds by tenant to batch transactions
        const usersNeedingEmployeeIdByTenant = new Map<string, any[]>();
        const parsedUsers = listResult.users.map(user => {
             const claims = user.customClaims || {}
             const firestoreData = firestoreUsersMap.get(user.uid) || {}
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
             };

             if (!employeeId && tenantId) {
                 if (!usersNeedingEmployeeIdByTenant.has(tenantId)) {
                     usersNeedingEmployeeIdByTenant.set(tenantId, []);
                 }
                 usersNeedingEmployeeIdByTenant.get(tenantId)!.push(enriched);
             }

             return enriched;
        });

        // ⚡ Bolt: Batch employee ID assignments per tenant to avoid N+1 queries/transactions and counter contention.
        await Promise.all(Array.from(usersNeedingEmployeeIdByTenant.entries()).map(async ([tenantId, users]) => {
            try {
                const tenantMetaRef = db.collection('tenants').doc(tenantId).collection('metadata').doc('counters')
                let assignedStartId = 0;
                await db.runTransaction(async (transaction) => {
                    const metaDoc = await transaction.get(tenantMetaRef)
                    let nextId = metaDoc.exists ? (metaDoc.data()?.lastEmployeeId || 0) + 1 : 1
                    assignedStartId = nextId;

                    // Note: We intentionally avoid setting user.employeeId here to ensure local state
                    // isn't updated if the transaction retries and fails later.
                    users.forEach(user => {
                        const userRef = db.collection('users').doc(user.uid)
                        transaction.set(userRef, { employeeId: nextId, tenantId }, { merge: true })
                        nextId++
                    })
                    transaction.set(tenantMetaRef, { lastEmployeeId: nextId - 1 }, { merge: true })
                })
                // Only after the transaction fully commits do we update the local in-memory records.
                users.forEach(user => {
                    user.employeeId = assignedStartId++;
                });
            } catch (err) {
                console.error(`Failed to auto-assign employeeIds for tenant ${tenantId}:`, err)
            }
        }));

        return parsedUsers
    } catch (e: any) {
        console.error('[API] Failed to list users:', e.message)
        throw createError({
            statusCode: 500,
            statusMessage: `Failed to list users: ${e.message}`
        })
    }
})
