## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2024-05-24 - Missing Auth & Stack Trace Leak in Admin Seed Endpoint
**Vulnerability:** The `/api/admin/seed` endpoint lacked authentication checks, and upon error, leaked full server stack traces to clients.
**Learning:** `ensureAdminInitialized` only sets up the Firebase SDK but does NOT verify client access or authorization. All admin endpoints must explicitly call `verifyAdminAccess(event)`. Exposing `e.stack` reveals internal execution paths.
**Prevention:** Always use `verifyAdminAccess` for protected endpoints and sanitize error responses by omitting internal stack traces.
