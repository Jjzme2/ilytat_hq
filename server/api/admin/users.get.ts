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

        // ⚡ Bolt: Group users needing employeeIds by tenantId to batch transactions
        const usersToProcess = listResult.users.map(user => {
            const claims = user.customClaims || {}
            const firestoreData = firestoreUsersMap.get(user.uid) || {}

            return {
                user,
                claims,
                firestoreData,
                tenantId: firestoreData.tenantId || claims.tenantId || null,
                role: claims.role || firestoreData.role || 'member',
                employeeId: firestoreData.employeeId || null
            }
        })

        const usersNeedingIdByTenant = new Map<string, typeof usersToProcess>()
        for (const data of usersToProcess) {
            if (!data.employeeId && data.tenantId) {
                if (!usersNeedingIdByTenant.has(data.tenantId)) {
                    usersNeedingIdByTenant.set(data.tenantId, [])
                }
                usersNeedingIdByTenant.get(data.tenantId)!.push(data)
            }
        }

        // ⚡ Bolt: Execute one transaction per tenant to assign all required employeeIds
        await Promise.all(
            Array.from(usersNeedingIdByTenant.entries()).map(async ([tenantId, users]) => {
                const tenantMetaRef = db.collection('tenants').doc(tenantId).collection('metadata').doc('counters')

                try {
                    await db.runTransaction(async (transaction) => {
                        const metaDoc = await transaction.get(tenantMetaRef)
                        let nextId = 1
                        if (metaDoc.exists) {
                            nextId = (metaDoc.data()?.lastEmployeeId || 0) + 1
                        }

                        // Assign IDs and prepare updates
                        users.forEach(data => {
                            data.employeeId = nextId
                            const userRef = db.collection('users').doc(data.user.uid)
                            transaction.set(userRef, { employeeId: nextId, tenantId }, { merge: true })
                            nextId++
                        })

                        // Update the counter once
                        transaction.set(tenantMetaRef, { lastEmployeeId: nextId - 1 }, { merge: true })
                    })
                } catch (err) {
                    console.error(`Failed to auto-assign employeeIds for tenant ${tenantId}:`, err)
                }
            })
        )

        // ⚡ Bolt: Map to final output format
        const enrichedUsers = usersToProcess.map(data => ({
            uid: data.user.uid,
            email: data.user.email || '',
            displayName: data.user.displayName || data.firestoreData.displayName || '',
            role: data.role,
            tenantId: data.tenantId,
            employeeId: data.employeeId,
            lastSignInTime: data.user.metadata.lastSignInTime || '',
            creationTime: data.user.metadata.creationTime || '',
            disabled: data.user.disabled,
            forcePasswordReset: data.claims.forcePasswordReset || false,
            photoURL: data.user.photoURL || data.firestoreData.photoURL || ''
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
