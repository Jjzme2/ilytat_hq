## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-05-25 - [HIGH] XSS Vulnerability in v-html bindings
**Vulnerability:** User-provided content (e.g., in `selectedMessage.body` in `inbox.vue` and `previewContent` in `DocumentCreator.vue`) was directly bound to Vue's `v-html` directive without sanitization, leading to a Cross-Site Scripting (XSS) vulnerability.
**Learning:** `v-html` does not provide any built-in sanitization. In Nuxt/SSR apps, using standard DOMPurify can cause 'window is not defined' errors during SSR.
**Prevention:** Always use `isomorphic-dompurify` to sanitize HTML content before binding it to `v-html` in Vue components, creating a dedicated sanitization utility (like `sanitizeHtml`) to ensure consistency and safety across the application.
