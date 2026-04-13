## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-02-14 - [Critical] Missing Authentication in Admin Seed Endpoint
**Vulnerability:** The `server/api/admin/seed.ts` endpoint lacked authentication and authorization checks and could be accessed without admin permissions. It also leaked `e.stack` internal information in error responses.
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in the `seed` endpoint.
**Prevention:** Always invoke `verifyAdminAccess(event)` at the beginning of `defineEventHandler` for any admin API route. Do not include internal execution details like `e.stack` in catch block error responses. Standardize on safe error boundaries (e.g., `{ success: false, error: e.message }`).
