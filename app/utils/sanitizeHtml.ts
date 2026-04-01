import DOMPurify from 'isomorphic-dompurify';

/**
 * Sanitizes HTML string to prevent XSS attacks.
 * Uses isomorphic-dompurify which works safely in both SSR and client environments.
 *
 * @param html The potentially unsafe HTML string
 * @returns Clean, safe HTML string
 */
export const sanitizeHtml = (html: string | undefined | null): string => {
    if (!html) return '';
    return DOMPurify.sanitize(html);
};
