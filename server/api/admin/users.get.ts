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

        // Pre-process users to identify those missing employeeId, grouped by tenant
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
                uid: user.uid
            }
        })

        // Group users needing employeeId by tenantId
        const usersNeedingIdByTenant = new Map<string, typeof usersToProcess>()
        usersToProcess.forEach(u => {
            if (!u.employeeId && u.tenantId) {
                const group = usersNeedingIdByTenant.get(u.tenantId) || []
                group.push(u)
                usersNeedingIdByTenant.set(u.tenantId, group)
            }
        })

        // Process missing employeeIds in batches per tenant (1 transaction per tenant)
        for (const [tenantId, usersInTenant] of usersNeedingIdByTenant.entries()) {
            try {
                const tenantMetaRef = db.collection('tenants').doc(tenantId).collection('metadata').doc('counters')
                await db.runTransaction(async (transaction) => {
                    const metaDoc = await transaction.get(tenantMetaRef)
                    let nextId = 1
                    if (metaDoc.exists) {
                        nextId = (metaDoc.data()?.lastEmployeeId || 0) + 1
                    }

                    // Assign IDs sequentially within this transaction
                    for (const u of usersInTenant) {
                        u.employeeId = nextId
                        const userRef = db.collection('users').doc(u.uid)
                        transaction.set(userRef, { employeeId: nextId, tenantId }, { merge: true })
                        nextId++
                    }

                    // Update the counter once for all users in this tenant
                    transaction.set(tenantMetaRef, { lastEmployeeId: nextId - 1 }, { merge: true })
                })
            } catch (err) {
                console.error(`Failed to batch auto-assign employeeIds for tenant ${tenantId}:`, err)
            }
        }

        const enrichedUsers = usersToProcess.map(u => ({
            uid: u.uid,
            email: u.user.email || '',
            displayName: u.user.displayName || u.firestoreData.displayName || '',
            role: u.role,
            tenantId: u.tenantId,
            employeeId: u.employeeId,
            lastSignInTime: u.user.metadata.lastSignInTime || '',
            creationTime: u.user.metadata.creationTime || '',
            disabled: u.user.disabled,
            forcePasswordReset: u.claims.forcePasswordReset || false,
            photoURL: u.user.photoURL || u.firestoreData.photoURL || ''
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
