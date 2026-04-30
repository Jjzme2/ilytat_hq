## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-04-30 - Prevent XSS with DOMPurify in v-html
**Vulnerability:** Vue's `v-html` directive was used to render raw HTML strings (`previewContent` and `selectedMessage.body`). If these strings contain malicious user input, it results in a Cross-Site Scripting (XSS) vulnerability.
**Learning:** Nuxt environments executing SSR require HTML sanitizers that work in both node and browser contexts. Standard DOMPurify fails during SSR because the DOM is absent.
**Prevention:** Always use `isomorphic-dompurify` wrapped in a central utility function (e.g., `sanitizeHtml`) before passing dynamic content to `v-html`. Create an `app/utils/sanitize.ts` to leverage Nuxt's auto-imports.
