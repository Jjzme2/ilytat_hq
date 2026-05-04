import DOMPurify from 'isomorphic-dompurify';

export const sanitizeHtml = (html: string): string => {
  if (!html) return '';
  return DOMPurify.sanitize(html);
};
