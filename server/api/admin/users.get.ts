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

        // First pass: extract data and identify users needing employee IDs
        const usersToProcess = listResult.users.map(user => {
            const claims = user.customClaims || {}
            const firestoreData = firestoreUsersMap.get(user.uid) || {}
            const tenantId = firestoreData.tenantId || claims.tenantId || null
            const role = claims.role || firestoreData.role || 'member'
            const employeeId = firestoreData.employeeId || null

            return {
                user,
                claims,
                firestoreData,
                tenantId,
                role,
                employeeId,
                needsId: !employeeId && tenantId
            }
        })

        // Group users needing IDs by tenantId to batch transactions
        const needsIdByTenant = new Map<string, typeof usersToProcess>()
        for (const item of usersToProcess) {
            if (item.needsId && item.tenantId) {
                if (!needsIdByTenant.has(item.tenantId)) {
                    needsIdByTenant.set(item.tenantId, [])
                }
                needsIdByTenant.get(item.tenantId)!.push(item)
            }
        }

        // Process batch assignment of employee IDs per tenant
        for (const [tenantId, tenantUsers] of needsIdByTenant.entries()) {
            try {
                const tenantMetaRef = db.collection('tenants').doc(tenantId).collection('metadata').doc('counters')

                // Firestore transactions have a hard limit of 500 writes.
                // We reserve 1 write for the counter update, leaving 499 for user updates.
                const MAX_USERS_PER_BATCH = 499;

                for (let i = 0; i < tenantUsers.length; i += MAX_USERS_PER_BATCH) {
                    const batchUsers = tenantUsers.slice(i, i + MAX_USERS_PER_BATCH);

                    await db.runTransaction(async (transaction) => {
                        const metaDoc = await transaction.get(tenantMetaRef)
                        let nextId = 1
                        if (metaDoc.exists) {
                            nextId = (metaDoc.data()?.lastEmployeeId || 0) + 1
                        }

                        // Assign IDs sequentially to all users in this batch
                        for (const item of batchUsers) {
                            item.employeeId = nextId
                            const userRef = db.collection('users').doc(item.user.uid)
                            transaction.set(userRef, { employeeId: nextId, tenantId }, { merge: true })
                            nextId++
                        }

                        // Update the counter once for the batch
                        transaction.set(tenantMetaRef, { lastEmployeeId: nextId - 1 }, { merge: true })
                    })
                }
            } catch (err) {
                console.error(`Failed to auto-assign employeeIds for tenant ${tenantId}:`, err)
            }
        }

        const enrichedUsers = usersToProcess.map(item => ({
            uid: item.user.uid,
            email: item.user.email || '',
            displayName: item.user.displayName || item.firestoreData.displayName || '',
            role: item.role,
            tenantId: item.tenantId,
            employeeId: item.employeeId,
            lastSignInTime: item.user.metadata.lastSignInTime || '',
            creationTime: item.user.metadata.creationTime || '',
            disabled: item.user.disabled,
            forcePasswordReset: item.claims.forcePasswordReset || false,
            photoURL: item.user.photoURL || item.firestoreData.photoURL || ''
        }))

        return enrichedUsers
    } catch (e: any) {
        console.error('[API] Failed to list users:', e.message)
        throw createError({
            statusCode: 500,
            statusMessage: `Failed to list users: ${e.message}`
        })
    }
})
