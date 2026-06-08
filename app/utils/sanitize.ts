import DOMPurify from 'isomorphic-dompurify';

/**
 * Sanitizes an HTML string to prevent XSS attacks.
 * It uses isomorphic-dompurify which is safe to use in Nuxt/SSR environments.
 *
 * @param content The unsafe HTML content
 * @returns The sanitized HTML string
 */
export const sanitizeHtml = (content: string): string => {
    if (!content) return '';
    return DOMPurify.sanitize(content);
};
