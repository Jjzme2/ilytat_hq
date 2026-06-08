## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## $(date +%Y-%m-%d) - Prevent XSS in v-html Directives
**Vulnerability:** User-provided or dynamic content rendered via Vue's `v-html` directive is susceptible to Cross-Site Scripting (XSS) attacks if not sanitized. This issue was found in `DocumentCreator.vue` and `inbox.vue`.
**Learning:** Standard DOMPurify can cause 'window is not defined' errors during Nuxt's Server-Side Rendering (SSR). It is critical to use SSR-compatible sanitization in universal applications.
**Prevention:** Always use `isomorphic-dompurify` to sanitize untrusted HTML content passed to `v-html` in Nuxt/Vue applications to ensure safety across both client and server environments.
