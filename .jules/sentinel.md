## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2025-02-13 - [Unauthenticated Admin Database Seeding & Error Stack Leakage]
**Vulnerability:** The `/api/admin/seed.ts` endpoint allowed unauthenticated access to run database migrations/seeding by failing to await `verifyAdminAccess(event)`. Additionally, the endpoint caught internal errors and directly exposed `e.stack` to the client.
**Learning:** Even if `ensureAdminInitialized()` is present, it does not perform authentication. Server endpoints must explicitly call and await `verifyAdminAccess(event)` or `verifyAdminToken(event)` to validate the request. Furthermore, `e.stack` must never be explicitly mapped to response objects as it reveals internal service paths and stack frames.
**Prevention:** Always verify incoming request tokens via `verifyAdminAccess` early in API routes, and return bounded error responses (e.g., `{ success: false, error: e.message }`) without capturing the stack.
