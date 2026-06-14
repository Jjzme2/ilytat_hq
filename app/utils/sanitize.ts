import DOMPurify from 'isomorphic-dompurify';

/**
 * Sanitizes HTML strings to prevent Cross-Site Scripting (XSS) attacks.
 * Uses isomorphic-dompurify to be safe in both client and server (SSR) environments.
 */
export function sanitizeHtml(html: string): string {
    if (!html) return '';
    return DOMPurify.sanitize(html);
}
