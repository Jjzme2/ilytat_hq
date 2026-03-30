import DOMPurify from 'isomorphic-dompurify';

/**
 * Sanitizes HTML content to prevent XSS attacks.
 * Uses isomorphic-dompurify to work correctly in both SSR and client-side environments.
 *
 * @param html The raw HTML string to sanitize.
 * @returns The sanitized HTML string safe for use with v-html.
 */
export function sanitizeHtml(html: string): string {
    if (!html) return '';
    return DOMPurify.sanitize(html);
}
