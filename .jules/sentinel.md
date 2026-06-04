## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-06-04 - [High] Prevent XSS in v-html Directives
**Vulnerability:** Unsanitized use of `v-html` directives for rendering user-supplied or template-generated content (e.g., in `inbox.vue` and `DocumentCreator.vue`) led to potential Cross-Site Scripting (XSS) risks.
**Learning:** `v-html` exposes the app to XSS vulnerabilities if the input isn't sanitized correctly. To prevent SSR issues when running on Nuxt, `isomorphic-dompurify` must be used over standard `dompurify` because Nuxt requires DOM manipulation variables not present globally during SSR.
**Prevention:** Always wrap variables passed into `v-html` with `sanitizeHtml` (using `isomorphic-dompurify`), which is globally auto-imported as a utility function. Avoid direct DOM insertion of raw HTML.
