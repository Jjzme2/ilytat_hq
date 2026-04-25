import DOMPurify from 'isomorphic-dompurify';

/**
 * Sanitizes HTML to prevent XSS vulnerabilities.
 * @param html The raw HTML string to sanitize.
 * @returns The sanitized HTML string.
 */
export function sanitizeHtml(html: string): string {
    if (!html) return '';
    return DOMPurify.sanitize(html);
}
