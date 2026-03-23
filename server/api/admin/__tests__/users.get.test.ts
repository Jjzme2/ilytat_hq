import { describe, it, expect, vi, beforeEach } from 'vitest'

const mockListUsers = vi.fn()
const mockGet = vi.fn()
const mockDoc = vi.fn()
const mockCollection = vi.fn()
const mockRunTransaction = vi.fn()
const mockSet = vi.fn()
const mockTransactionGet = vi.fn()

vi.mock('firebase-admin/auth', () => ({
    getAuth: () => ({
        listUsers: mockListUsers
    })
}))

vi.mock('firebase-admin/firestore', () => ({
    getFirestore: () => ({
        collection: mockCollection,
        runTransaction: mockRunTransaction
    })
}))

vi.mock('../../utils/adminAuth', () => ({
    verifyAdminAccess: vi.fn(),
    ensureAdminInitialized: vi.fn()
}))

vi.mock('h3', () => ({
    defineEventHandler: (handler: any) => handler,
    createError: (err: any) => err
}))

describe('users.get.ts', () => {
    let handler: any

    beforeEach(async () => {
        vi.clearAllMocks()

        mockCollection.mockReturnValue({
            doc: mockDoc,
            get: mockGet
        })

        mockDoc.mockReturnValue({
            collection: mockCollection
        })

        // Require the handler to avoid caching issues with mocks
        const module = await import('../users.get')
        handler = module.default
    })

    it('should assign employeeIds to multiple users in a single transaction per tenant', async () => {
        // Setup mock users
        mockListUsers.mockResolvedValue({
            users: [
                { uid: 'u1', customClaims: { tenantId: 't1' }, metadata: {} },
                { uid: 'u2', customClaims: { tenantId: 't1' }, metadata: {} },
                { uid: 'u3', customClaims: { tenantId: 't2' }, metadata: {} },
                { uid: 'u4', customClaims: { tenantId: 't1' }, metadata: {} }, // 3 users for t1
            ]
        })

        mockGet.mockResolvedValue({
            docs: []
        })

        mockTransactionGet.mockResolvedValue({
            exists: true,
            data: () => ({ lastEmployeeId: 100 })
        })

        mockRunTransaction.mockImplementation(async (callback: any) => {
            const transaction = {
                get: mockTransactionGet,
                set: mockSet
            }
            await callback(transaction)
        })

        const result = await handler({} as any)

        expect(mockRunTransaction).toHaveBeenCalledTimes(2) // Once for t1, once for t2

        // Assert users for t1 got sequential IDs
        const t1Users = result.filter((u: any) => u.tenantId === 't1')
        expect(t1Users[0].employeeId).toBe(101)
        expect(t1Users[1].employeeId).toBe(102)
        expect(t1Users[2].employeeId).toBe(103)

        // Assert user for t2 got an ID
        const t2Users = result.filter((u: any) => u.tenantId === 't2')
        expect(t2Users[0].employeeId).toBe(101) // Assuming counter for t2 also returns 100 for simplicity of mock

        // Assert set was called correctly
        // 3 users + 1 counter = 4 sets for t1
        // 1 user + 1 counter = 2 sets for t2
        // total 6 sets
        expect(mockSet).toHaveBeenCalledTimes(6)
    })

    it('should chunk assignment transactions when there are more than 499 users for a tenant', async () => {
        // Setup 500 mock users for a single tenant
        const mockUsers = Array.from({ length: 500 }, (_, i) => ({
            uid: `u${i}`,
            customClaims: { tenantId: 't1' },
            metadata: {}
        }))

        mockListUsers.mockResolvedValue({ users: mockUsers })
        mockGet.mockResolvedValue({ docs: [] })

        let currentCounter = 100
        mockTransactionGet.mockImplementation(() => ({
            exists: true,
            data: () => ({ lastEmployeeId: currentCounter })
        }))

        mockRunTransaction.mockImplementation(async (callback: any) => {
            const transaction = {
                get: mockTransactionGet,
                set: (ref: any, data: any) => {
                    mockSet(ref, data)
                    if (data.lastEmployeeId) {
                        currentCounter = data.lastEmployeeId
                    }
                }
            }
            await callback(transaction)
        })

        const result = await handler({} as any)

        // Since we have 500 users and batch size is 499, it should split into 2 transactions
        expect(mockRunTransaction).toHaveBeenCalledTimes(2)

        // Assert all 500 users got their IDs mapped properly
        expect(result.length).toBe(500)
        expect(result[0].employeeId).toBe(101)
        expect(result[498].employeeId).toBe(599) // Last user in first batch
        expect(result[499].employeeId).toBe(600) // First user in second batch

        // Assert set calls: 500 user sets + 2 counter sets = 502 total
        expect(mockSet).toHaveBeenCalledTimes(502)
    })
})
