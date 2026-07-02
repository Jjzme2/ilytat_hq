## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-02-14 - [Critical] XSS Vulnerability via v-html
**Vulnerability:** Several Vue components (`app/pages/inbox.vue`, `app/components/documents/DocumentCreator.vue`) were directly rendering un-sanitized user input via `v-html` tags. This creates a critical Cross-Site Scripting (XSS) vulnerability.
**Learning:** Nuxt and Vue's `v-html` directive does not sanitize input natively. Any user-generated content rendered via `v-html` must be sanitized. Standard `dompurify` cannot be used directly in a Nuxt application without running into 'window is not defined' during Server-Side Rendering (SSR).
**Prevention:** Always use `isomorphic-dompurify` (wrapped in a utility like `app/utils/sanitize.ts` using `sanitizeHtml()`) to sanitize user-generated HTML content before binding it to `v-html`.
