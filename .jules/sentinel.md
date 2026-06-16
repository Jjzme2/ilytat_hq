## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-05-24 - [High] Cross-Site Scripting (XSS) via v-html
**Vulnerability:** The `v-html` directive was used to render raw, unsanitized user content (`selectedMessage.body` in `inbox.vue` and `previewContent` in `DocumentCreator.vue`). This creates a high risk of Cross-Site Scripting (XSS) if malicious scripts are injected into these fields.
**Learning:** Nuxt/Vue does not automatically sanitize content rendered with `v-html`. `isomorphic-dompurify` should be used instead of standard `dompurify` to prevent 'window is not defined' errors during SSR.
**Prevention:** Always sanitize any untrusted or dynamic content before rendering it with `v-html`. Created a `sanitizeHtml` utility using `isomorphic-dompurify` for this purpose.
