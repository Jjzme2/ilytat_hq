import DOMPurify from 'isomorphic-dompurify';

/**
 * Sanitizes HTML string using isomorphic-dompurify to prevent XSS vulnerabilities.
 * It works both on the client side and server side (SSR) securely.
 */
export const sanitizeHtml = (dirtyHtml: string): string => {
    if (!dirtyHtml) return '';
    return DOMPurify.sanitize(dirtyHtml);
};
