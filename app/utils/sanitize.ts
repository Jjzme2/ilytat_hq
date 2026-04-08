import DOMPurify from 'isomorphic-dompurify';

/**
 * Sanitizes HTML to prevent XSS attacks.
 * Uses isomorphic-dompurify to run securely on both client and server (SSR).
 */
export function sanitizeHtml(html: string): string {
    return DOMPurify.sanitize(html);
}
