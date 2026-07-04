## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-02-13 - [Critical] Swallowed Authentication Errors in Admin Endpoints
**Vulnerability:** Multiple admin API routes wrapped `verifyAdminAccess(event)` in empty `try...catch` blocks (intended as local dev fallbacks). This swallowed 403 Forbidden and 401 Unauthorized errors, causing the routes to proceed executing sensitive operations without valid admin privileges.
**Learning:** Empty try/catch blocks around security checks defeat the purpose of the check entirely by preventing the authentication error from propagating to the framework's error handler.
**Prevention:** Never wrap `verifyAdminAccess` or other authentication guards in `try...catch` blocks unless explicitly handling and re-throwing the error. Allow exceptions to propagate.
