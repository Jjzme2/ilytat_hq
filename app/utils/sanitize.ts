import DOMPurify from 'isomorphic-dompurify';

/**
 * Sanitizes HTML strings to prevent XSS attacks when using v-html.
 * Uses isomorphic-dompurify which works on both client and server side.
 *
 * @param html The raw, potentially unsafe HTML string
 * @returns A sanitized, safe HTML string
 */
export function sanitizeHtml(html: string | undefined | null): string {
    if (!html) return '';
    return DOMPurify.sanitize(html);
}
