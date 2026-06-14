## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-06-14 - [Critical] XSS Vulnerability in Vue templates via v-html
**Vulnerability:** The application used `v-html` to render potentially untrusted data (`selectedMessage.body` in `Inbox` and `previewContent` in `DocumentCreator`) directly to the DOM without sanitization, leading to a Cross-Site Scripting (XSS) vulnerability.
**Learning:** Using `v-html` directly with unverified user input allows attackers to inject malicious scripts. Furthermore, in Nuxt/Vue applications with Server-Side Rendering (SSR), `dompurify` can cause "window is not defined" errors.
**Prevention:** Always sanitize input provided to `v-html`. Use `isomorphic-dompurify` to safely sanitize HTML in both client and SSR environments. We implemented a `sanitizeHtml` utility that uses `isomorphic-dompurify` and applies it automatically when using `v-html`.
