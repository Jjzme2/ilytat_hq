## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-02-14 - [Critical] Authorization Bypass in Admin Endpoints
**Vulnerability:** Empty `try...catch` blocks around `verifyAdminAccess(event)` in five admin endpoints (`invite.post.ts`, `message.post.ts`, `user-status.post.ts`, `user-action.post.ts`, `users.get.ts`) swallowed authentication errors, effectively bypassing the role check and allowing unauthorized users access.
**Learning:** Adding fallback logic intended for local development can inadvertently introduce authorization bypass in production if it catches and swallows authentication exceptions.
**Prevention:** Never wrap `verifyAdminAccess(event)` or other authentication guards in empty `try...catch` blocks. Fail securely and ensure exceptions propagate correctly.
