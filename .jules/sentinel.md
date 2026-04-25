## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-04-25 - [Critical] XSS Vulnerability in v-html Bindings
**Vulnerability:** The application used Vue's `v-html` directive to render user-supplied content directly in `inbox.vue` and `DocumentCreator.vue` without any sanitization, exposing it to Cross-Site Scripting (XSS) attacks.
**Learning:** Vue's `v-html` does not sanitize content automatically. In a Nuxt SSR environment, standard `dompurify` cannot be used directly as it relies on the browser `window` object, causing SSR crashes.
**Prevention:** Always wrap `v-html` bindings with a sanitizer. In Nuxt/Vue SSR apps, use `isomorphic-dompurify` to create a centralized `sanitizeHtml` utility function that works safely on both the server and the client.
