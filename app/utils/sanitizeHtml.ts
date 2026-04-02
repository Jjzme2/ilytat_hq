import DOMPurify from 'isomorphic-dompurify';

/**
 * Sanitizes HTML to prevent XSS vulnerabilities.
 * Uses isomorphic-dompurify for safe execution in both SSR (Node.js) and CSR (Browser) environments.
 *
 * @param dirtyHtml The potentially unsafe HTML string
 * @returns A sanitized, safe HTML string
 */
export function sanitizeHtml(dirtyHtml: string): string {
    if (!dirtyHtml) return '';
    return DOMPurify.sanitize(dirtyHtml);
}
