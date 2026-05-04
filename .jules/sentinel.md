## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-05-23 - [High] XSS Vulnerability in v-html Bindings
**Vulnerability:** Several Vue components (`DocumentCreator.vue`, `inbox.vue`) were directly binding unsanitized data (e.g. `previewContent`, `selectedMessage.body`) to the `v-html` directive. This exposed the application to XSS attacks if the data source contained malicious payloads.
**Learning:** By default, Vue's `v-html` does not sanitize HTML. A common mitigation strategy in Nuxt applications is required to ensure sanitization functions correctly on both SSR and CSR contexts.
**Prevention:** Always use a dedicated sanitization function (like `sanitizeHtml` via `isomorphic-dompurify`) when rendering raw HTML using `v-html`.
