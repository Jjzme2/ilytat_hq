## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2025-04-08 - Prevent XSS in v-html directives
**Vulnerability:** Found `v-html` used directly without sanitization in `app/pages/inbox.vue` and `app/components/documents/DocumentCreator.vue`. This can lead to XSS vulnerabilities when displaying user-generated or dynamic content.
**Learning:** `DOMPurify` requires the `window` object to function, causing Nuxt Server-Side Rendering (SSR) to fail if run universally. We must use `isomorphic-dompurify` to safely sanitize HTML on both the client side and server side to prevent SSR-based XSS attacks on initial page loads.
**Prevention:** Always use a centralized wrapper utility (`sanitizeHtml`) that uses an isomorphic sanitizer whenever using `v-html` in Nuxt apps.
