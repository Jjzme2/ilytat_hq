import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { assertFails, assertSucceeds, initializeTestEnvironment, RulesTestEnvironment } from '@firebase/rules-unit-testing';
import * as fs from 'fs';

let testEnv: RulesTestEnvironment;

beforeAll(async () => {
    testEnv = await initializeTestEnvironment({
        projectId: 'ilytat-hq-test',
        firestore: {
            rules: fs.readFileSync('firestore.rules', 'utf8'),
            host: '127.0.0.1',
            port: 8080
        }
    });
});

afterAll(async () => {
    await testEnv.cleanup();
});

beforeEach(async () => {
    await testEnv.clearFirestore();
});

describe('Fail Open Vulnerability', () => {
    it('should deny access to documents with null tenantId', async () => {
        await testEnv.withSecurityRulesDisabled(async (context) => {
            await context.firestore().doc('projects/no-tenant').set({ name: 'Secret', tenantId: null });
        });
        const bob = testEnv.authenticatedContext('bob', { tenantId: 'tenant-2' });

        await assertFails(bob.firestore().doc('projects/no-tenant').get());
    });
});
