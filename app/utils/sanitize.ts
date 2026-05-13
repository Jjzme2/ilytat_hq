import sanitizeHtmlLib from 'sanitize-html';

export function sanitizeHtml(html: string): string {
    return sanitizeHtmlLib(html, {
        allowedTags: [
            'b', 'i', 'em', 'strong', 'a', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
            'ul', 'ol', 'li', 'br', 'span', 'div', 'blockquote', 'code', 'pre', 'hr'
        ],
        allowedAttributes: {
            'a': ['href', 'target', 'rel'],
            'span': ['class', 'style'],
            'div': ['class', 'style'],
            'p': ['class', 'style'],
        },
        allowedSchemes: ['http', 'https', 'mailto'],
    });
}
