## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-10-27 - [CRITICAL] Admin Authentication Bypass & Stack Trace Disclosure
**Vulnerability:** The `server/api/admin/seed.ts` endpoint was entirely missing the `verifyAdminAccess` check, allowing unauthorized execution of the database seeding migration. Additionally, its catch block returned the raw `e.stack` upon failure, exposing internal application paths and execution flow to the caller.
**Learning:** Nuxt Nitro endpoints must manually explicitly invoke authorization checks; they are not inherited from folder structure or surrounding middleware automatically. Even "internal" or temporary endpoints like seeders must have identical authorization to standard administrative endpoints. Error boundaries must never leak stack traces.
**Prevention:** Ensure all new server routes within `server/api/admin/` have `await verifyAdminAccess(event)` as their first execution step. Standardize on safe error responses (e.g., `{ success: false, error: e.message }`) across all API routes, strictly forbidding `e.stack` in JSON responses.
