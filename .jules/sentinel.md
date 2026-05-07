## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-05-18 - Missing XSS Sanitization in v-html
**Vulnerability:** Raw HTML output was being rendered using `v-html` in `app/pages/inbox.vue` and `app/components/documents/DocumentCreator.vue` without sanitization. This allowed for Cross-Site Scripting (XSS) via maliciously crafted message bodies or document contents.
**Learning:** `marked` or generic content variables don't sanitize HTML by default. When using `v-html`, it is critical to sanitize the payload to prevent script execution, specifically taking SSR environments into consideration so initial loads don't return raw unsanitized HTML.
**Prevention:** Created a centralized utility `app/utils/sanitize.ts` using `isomorphic-dompurify`. Any future use of `v-html` must wrap its argument in `sanitizeHtml()`.
