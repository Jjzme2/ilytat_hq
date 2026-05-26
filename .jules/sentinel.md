## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2025-05-26 - [XSS] Unsanitized v-html rendering in components
**Vulnerability:** XSS vulnerability found in `DocumentCreator.vue` and `inbox.vue` where user-provided inputs (`previewContent` and `selectedMessage.body`) were rendered using `v-html` without any sanitization.
**Learning:** In Vue/Nuxt apps, rendering unescaped HTML content using `v-html` directly exposes the app to Cross-Site Scripting (XSS) if the data source contains malicious scripts.
**Prevention:** Always sanitize HTML input before rendering using robust libraries like `isomorphic-dompurify`. Created a global `sanitizeHtml` utility to enforce this securely.
