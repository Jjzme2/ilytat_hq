## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-02-16 - [XSS via v-html Directive]
**Vulnerability:** Several Vue components (`app/components/documents/DocumentCreator.vue` and `app/pages/inbox.vue`) were using the `v-html` directive to render dynamic content without any sanitization, creating a Cross-Site Scripting (XSS) vulnerability.
**Learning:** Even internal toolings or pre-compiled content rendered via `v-html` can be an attack vector if any underlying variables can be manipulated by users. Always sanitize data bound to `v-html` to prevent malicious script injection.
**Prevention:** The `sanitize-html` library was added and implemented via a global `sanitizeHtml` utility. All `v-html` bindings should be wrapped with `sanitizeHtml()` moving forward to ensure defense in depth.
