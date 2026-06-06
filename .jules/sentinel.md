## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2025-02-27 - Prevent XSS in Vue templates with isomorphic-dompurify
**Vulnerability:** Unsanitized use of `v-html` with user-provided content in DocumentCreator and inbox templates.
**Learning:** `v-html` directly injects HTML without sanitization in Vue. Using `dompurify` directly fails during Server-Side Rendering (SSR) in Nuxt due to missing `window` object.
**Prevention:** Use `isomorphic-dompurify` in Nuxt/Vue applications instead of standard `dompurify` to prevent XSS vulnerabilities when rendering HTML content with `v-html` while avoiding SSR 'window is not defined' errors.
