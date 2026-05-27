## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-05-24 - [High] Cross-Site Scripting (XSS) in v-html bindings
**Vulnerability:** User-provided or dynamic content was bound directly to `v-html` directives in `app/components/documents/DocumentCreator.vue` and `app/pages/inbox.vue` without prior sanitization, creating an XSS vulnerability.
**Learning:** Using raw `v-html` in Vue/Nuxt apps is inherently dangerous when rendering untrusted HTML data.
**Prevention:** Always use a sanitizer like `isomorphic-dompurify` (to prevent SSR 'window is not defined' errors) before passing data to `v-html`.
