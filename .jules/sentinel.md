## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2025-02-28 - [XSS] Fix v-html Vulnerability with isomorphic-dompurify
**Vulnerability:** Found `v-html` usages exposing the app to Cross-Site Scripting (XSS) in `app/pages/inbox.vue` and `app/components/documents/DocumentCreator.vue`. User-provided or external data was rendered directly as raw HTML without sanitization.
**Learning:** Nuxt / SSR environments crash when using the standard `dompurify` package since it requires a `window` object.
**Prevention:** Always use `isomorphic-dompurify` to sanitize inputs before passing them to `v-html` directives to ensure safe rendering in both server and client environments.
