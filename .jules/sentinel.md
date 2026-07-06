## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-02-14 - [Critical] Empty try/catch Bypass in Admin Auth
**Vulnerability:** Multiple server-side admin endpoints wrapped `await verifyAdminAccess(event)` in an empty `try...catch` block (initially intended as a local dev fallback). This prevented `verifyAdminAccess` from throwing 403 errors, completely bypassing authorization for these endpoints. The `/api/admin/seed` endpoint also lacked authorization checks and leaked stack traces on errors.
**Learning:** Never swallow authentication/authorization exceptions in server routes. Development fallbacks that bypass auth must be explicitly conditionally gated (e.g., `if (process.env.NODE_ENV !== 'production')`) or removed entirely to prevent accidental exposure in production.
**Prevention:** Remove all empty `try...catch` blocks around `verifyAdminAccess`. Always ensure errors properly propagate, and ensure all internal administrative endpoints explicitly verify access before taking action. Avoid leaking error stacks to clients.
