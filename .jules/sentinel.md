## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2026-06-10 - [CRITICAL] Fix unauthenticated admin endpoint and error exposure in server/api/admin/seed.ts
**Vulnerability:** The seed API endpoint `server/api/admin/seed.ts` lacked `verifyAdminAccess(event)`, making it an unauthenticated admin endpoint. It also leaked server stack traces in error responses via `stack: e.stack`.
**Learning:** Endpoints that utilize `ensureAdminInitialized()` do not authenticate the request. Authentication and authorization requires explicitly calling `await verifyAdminAccess(event)`. Exposing internal stack traces to clients can aid attackers.
**Prevention:** Always verify admin endpoints use `verifyAdminAccess()`. Do not return `e.stack` in public API responses.
