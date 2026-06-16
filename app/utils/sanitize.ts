import DOMPurify from 'isomorphic-dompurify';

/**
 * Sanitizes an HTML string to prevent Cross-Site Scripting (XSS).
 * Uses isomorphic-dompurify to be safe for both client and server-side rendering (SSR).
 *
 * @param html The raw HTML string to sanitize.
 * @returns The sanitized HTML string safe for v-html.
 */
export function sanitizeHtml(html: string): string {
    if (!html) return '';
    return DOMPurify.sanitize(html);
}
