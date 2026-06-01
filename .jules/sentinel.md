## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-06-01 - [Critical] Authentication Bypass via Dev Fallback
**Vulnerability:** Multiple `server/api/admin` endpoints wrapped `await verifyAdminAccess(event)` in a `try/catch` block that swallowed errors as a "local dev fallback". `server/api/admin/seed.ts` omitted it entirely and leaked `e.stack`.
**Learning:** Wrapping security middleware in a `try/catch` that ignores the error results in a complete authorization bypass in production. Local development fallbacks must not bypass core security checks in shared application code.
**Prevention:** Never catch authorization errors in middleware or API endpoints unless explicitly returning a secure 401/403 response. Remove unused development fallbacks before merging.
