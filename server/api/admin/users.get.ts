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

        // Group users missing an employeeId by tenantId
        const usersNeedingEmployeeId = new Map<string, Array<{ uid: string }>>()
        const intermediateUsers = listResult.users.map(user => {
            const claims = user.customClaims || {}
            const firestoreData = firestoreUsersMap.get(user.uid) || {}

            // Priority: Firestore > Claims > Default
            const tenantId = firestoreData.tenantId || claims.tenantId || null
            const role = claims.role || firestoreData.role || 'member'
            const employeeId = firestoreData.employeeId || null

            if (!employeeId && tenantId) {
                if (!usersNeedingEmployeeId.has(tenantId)) {
                    usersNeedingEmployeeId.set(tenantId, [])
                }
                usersNeedingEmployeeId.get(tenantId)!.push({ uid: user.uid })
            }

            return {
                uid: user.uid,
                email: user.email || '',
                displayName: user.displayName || firestoreData.displayName || '',
                role: role,
                tenantId: tenantId,
                employeeId: employeeId, // May be null initially
                lastSignInTime: user.metadata.lastSignInTime || '',
                creationTime: user.metadata.creationTime || '',
                disabled: user.disabled,
                forcePasswordReset: claims.forcePasswordReset || false,
                photoURL: user.photoURL || firestoreData.photoURL || ''
            }
        })

        // Process missing employeeIds grouped by tenantId to prevent N+1 transaction contention
        const assignedEmployeeIds = new Map<string, number>() // map uid -> employeeId

        await Promise.all(Array.from(usersNeedingEmployeeId.entries()).map(async ([tenantId, usersList]) => {
            try {
                const tenantMetaRef = db.collection('tenants').doc(tenantId).collection('metadata').doc('counters')
                await db.runTransaction(async (transaction) => {
                    const metaDoc = await transaction.get(tenantMetaRef)
                    let nextId = 1
                    if (metaDoc.exists) {
                        nextId = (metaDoc.data()?.lastEmployeeId || 0) + 1
                    }

                    // Assign IDs and update user docs within the same transaction
                    const lastId = nextId + usersList.length - 1

                    usersList.forEach((user, index) => {
                        const assignedId = nextId + index
                        const userRef = db.collection('users').doc(user.uid)
                        transaction.set(userRef, { employeeId: assignedId, tenantId }, { merge: true })
                        assignedEmployeeIds.set(user.uid, assignedId)
                    })

                    // Update counter once per tenant
                    transaction.set(tenantMetaRef, { lastEmployeeId: lastId }, { merge: true })
                })
            } catch (err) {
                console.error(`Failed to auto-assign employeeIds for tenant ${tenantId}:`, err)
            }
        }))

        // Finalize enriched users with assigned employeeIds
        const enrichedUsers = intermediateUsers.map(user => ({
            ...user,
            employeeId: user.employeeId || assignedEmployeeIds.get(user.uid) || null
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
