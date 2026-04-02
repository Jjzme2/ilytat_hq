import DOMPurify from 'isomorphic-dompurify';

/**
 * Sanitizes an HTML string to prevent XSS vulnerabilities.
 * Uses isomorphic-dompurify to work safely in both SSR and client-side environments.
 *
 * @param html The unsafe HTML string to sanitize.
 * @returns The sanitized HTML string.
 */
export function sanitizeHtml(html: string): string {
    return DOMPurify.sanitize(html);
}
