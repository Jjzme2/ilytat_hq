## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-05-22 - Sanitize HTML rendering in v-html
**Vulnerability:** XSS (Cross-Site Scripting) vulnerability found in Vue components (`DocumentCreator.vue` and `inbox.vue`) where user-controlled input was rendered raw using `v-html`.
**Learning:** Using `v-html` exposes the application to XSS attacks if the content is not sanitized. It's crucial to always sanitize user content before rendering it as HTML.
**Prevention:** Added `isomorphic-dompurify` library and a `sanitizeHtml` utility function. All `v-html` bindings have been updated to use `sanitizeHtml(content)`. A team policy should dictate that `v-html` is never used without a sanitizer wrapper.
