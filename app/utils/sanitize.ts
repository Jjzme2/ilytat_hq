import DOMPurify from 'isomorphic-dompurify';

/**
 * Sanitizes an HTML string to prevent XSS attacks.
 * Uses isomorphic-dompurify to work correctly on both server (SSR) and client.
 *
 * @param html The potentially unsafe HTML string
 * @returns A sanitized HTML string safe for use with v-html
 */
export function sanitizeHtml(html: string | undefined | null): string {
  if (!html) return '';
  return DOMPurify.sanitize(html);
}
