## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-06-24 - [Critical] Authorization Bypass via Empty Catch Blocks
**Vulnerability:** Several admin endpoints (`invite.post.ts`, `message.post.ts`, `user-action.post.ts`, `user-status.post.ts`, `users.get.ts`) wrapped `verifyAdminAccess(event)` in an empty `try...catch` block. This swallowed the 403/401 authentication errors and allowed unauthenticated execution of the admin routines below it.
**Learning:** Empty try-catch blocks around authorization checks completely bypass the intended security control. "Local dev fallbacks" that skip auth checks are a severe risk if pushed to production.
**Prevention:** Never wrap `verifyAdminAccess` in a silent catch block. If local dev requires a fallback, handle it via environment variables or explicit mock utilities, never by silencing the core security exception.
