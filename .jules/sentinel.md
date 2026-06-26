## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2026-06-26 - [Critical] Authorization Bypass in Admin Endpoints
**Vulnerability:** Multiple admin endpoints wrapped `verifyAdminAccess(event)` in empty `try...catch` blocks, swallowing authentication errors and causing authorization checks to fail open instead of failing securely with a 403 error.
**Learning:** Wrapping security checks in empty `catch` blocks for 'local dev fallbacks' completely neuters the authorization layer in production.
**Prevention:** Never swallow authentication/authorization exceptions. Security middleware or checks must be allowed to throw HTTP errors to properly block access.
