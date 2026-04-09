## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-04-09 - [XSS vulnerabilities via v-html]
**Vulnerability:** XSS vulnerabilities through raw use of `v-html` in Vue templates.
**Learning:** Raw use of `v-html` allows malicious actors to execute arbitrary scripts in the application. When rendering user-supplied or AI-generated HTML in Nuxt, it is crucial to use a sanitization library to prevent Cross-Site Scripting (XSS).
**Prevention:** Always wrap variables passed to `v-html` in a robust HTML sanitization function like `DOMPurify.sanitize`. In an SSR context like Nuxt, prefer `isomorphic-dompurify`.
