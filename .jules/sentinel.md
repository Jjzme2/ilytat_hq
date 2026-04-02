## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-05-22 - [Missing Authentication in Database Seed Endpoint]
**Vulnerability:** The `server/api/admin/seed.ts` endpoint was unprotected, allowing unauthenticated users to potentially trigger the database seeding script. It also exposed full stack traces on error via `e.stack`.
**Learning:** Even one-off administration endpoints like seeds/migrations require explicit `verifyAdminAccess` middleware checks. Unhandled error fields can leak server execution specifics.
**Prevention:** Always verify token and admin role via `verifyAdminAccess(event)` at the beginning of administrative routes. Remove `stack` attributes from API error objects before sending to clients.
