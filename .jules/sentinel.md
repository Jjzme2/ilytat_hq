## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-04-17 - [High] Insecure HTML Sanitization during SSR
**Vulnerability:** XSS vulnerabilities existed due to using `v-html` with unsanitized HTML input. The codebase previously lacked a way to sanitize HTML safely across both client and server boundaries.
**Learning:** The `marked` library and Vue's `v-html` do not sanitize by default. Furthermore, standard `dompurify` or skipping sanitization during Nuxt SSR causes critical XSS vulnerabilities on initial load. The application strictly requires `isomorphic-dompurify`.
**Prevention:** Any raw HTML must be wrapped in `sanitizeHtml()` (from `app/utils/sanitize.ts`) before being used with Vue's `v-html` to prevent XSS vulnerabilities and maintain Nuxt SSR compatibility.
