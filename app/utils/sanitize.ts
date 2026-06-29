import DOMPurify from 'isomorphic-dompurify';

/**
 * Sanitizes an HTML string to prevent XSS vulnerabilities.
 * Uses isomorphic-dompurify to work safely during both SSR and CSR.
 *
 * @param html The potentially unsafe HTML string
 * @returns The sanitized, safe HTML string
 */
export function sanitizeHtml(html: string): string {
    if (!html) return '';
    return DOMPurify.sanitize(html);
}
