## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2025-02-27 - Prevent XSS in Vue's v-html
**Vulnerability:** Found `v-html` directives used to render user-provided content (like `previewContent` in DocumentCreator and `selectedMessage.body` in inbox messages) without any sanitization. The `marked` library or raw user inputs do not sanitize HTML by default.
**Learning:** Returning raw, unsanitized HTML in `v-html` creates critical Cross-Site Scripting (XSS) vulnerabilities.
**Prevention:** Always wrap variables bound to `v-html` with `sanitizeHtml(content)`, using a centralized utility relying on `isomorphic-dompurify`.
