import DOMPurify from 'isomorphic-dompurify';

/**
 * Sanitizes an HTML string to prevent XSS vulnerabilities.
 * It removes potentially dangerous tags, attributes, and scripts.
 *
 * @param html The potentially unsafe HTML string.
 * @returns The sanitized, safe HTML string.
 */
export function sanitizeHtml(html: string | undefined | null): string {
    if (!html) return '';
    return DOMPurify.sanitize(html);
}
