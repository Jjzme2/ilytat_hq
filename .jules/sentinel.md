## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2025-05-18 - [Critical] Authorization Bypass in Admin API Routes
**Vulnerability:** Multiple admin API routes (`invite.post.ts`, `message.post.ts`, `user-action.post.ts`, `user-status.post.ts`, `users.get.ts`, `verify-access.get.ts`) swallowed authentication errors from `verifyAdminAccess(event)` using empty `catch` blocks labeled as "Local dev fallback", effectively bypassing authorization for any unauthenticated user.
**Learning:** Silent fallbacks intended for local development can lead to catastrophic authorization bypasses in production if not strictly guarded by environment checks.
**Prevention:** Never use empty `catch` blocks around authorization assertions. Always explicitly throw a 403 Forbidden error upon authentication failure. If local bypasses are absolutely necessary, they must check for a specific, explicit local development environment variable (e.g., `process.env.NODE_ENV !== 'production'`) AND log a loud warning, rather than failing open globally.
