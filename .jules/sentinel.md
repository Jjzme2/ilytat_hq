## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2025-02-28 - Unauthenticated admin seed endpoint and stack trace leak
**Vulnerability:** The `/api/admin/seed` API endpoint used for database seeding lacked authentication/authorization checks (`verifyAdminAccess`) and explicitly leaked stack traces (`e.stack`) on errors.
**Learning:** Admin or maintenance endpoints might be mistakenly excluded from standard auth middleware. Returning raw errors via `e.stack` exposes internal file structures.
**Prevention:** Ensure all admin API handlers call `verifyAdminAccess(event)`. Never expose `.stack` properties in JSON error responses from server routes.
