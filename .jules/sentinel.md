## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2025-02-14 - [HIGH] XSS Vulnerability in Vue Raw HTML Bindings
**Vulnerability:** The application was using Vue's `v-html` directive to render user-provided content directly without sanitization, exposing it to Cross-Site Scripting (XSS) attacks.
**Learning:** Raw HTML bindings in Vue do not sanitize content by default. Additionally, because the application uses Nuxt with Server-Side Rendering (SSR), `isomorphic-dompurify` must be used instead of standard `dompurify` to ensure the HTML is safely processed on both the client and server.
**Prevention:** Always sanitize any untrusted or user-supplied HTML using a dedicated utility (e.g., `sanitizeHtml`) wrapping `DOMPurify.sanitize` before passing it to `v-html`.
