/**
 * Sanitizes a cloud storage key to prevent directory traversal attacks.
 */
export function sanitizeKey(key: string): string {
    if (!key) return key;
    // Remove directory traversal patterns while preserving valid folder separators
    return key.replace(/\.\.\//g, '').replace(/\/\//g, '/').replace(/^\/+/, '');
}
