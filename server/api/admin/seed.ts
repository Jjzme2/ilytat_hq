import { defineEventHandler, createError } from 'h3';
import { runMigration } from '../../../AI/Migrations/20260210_InitialSeed';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { ensureAdminInitialized, verifyAdminAccess } from '../../utils/adminAuth';

// Initialize Firebase Admin SDK
// This runs on the server (Nitro)

export default defineEventHandler(async (event) => {
    try {
        await verifyAdminAccess(event);
    } catch (e: any) {
        throw createError({ statusCode: 403, statusMessage: 'Unauthorized' });
    }

    ensureAdminInitialized();

    try {
        const db = getFirestore();
        const auth = getAuth();
        const result = await runMigration(db, auth);
        return result;
    } catch (e: any) {
        // Prevent leaking stack trace
        throw createError({
            statusCode: 500,
            statusMessage: e.message || 'Seed failed'
        });
    }
});
