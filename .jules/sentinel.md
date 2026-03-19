## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-03-19 - [Critical] Unprotected Database Seed Endpoint & Stack Trace Leak
**Vulnerability:** The `server/api/admin/seed.ts` endpoint directly modified the database without validating user authentication. Also, the endpoint's error response leaked internal stack traces.
**Learning:** Nuxt API routes using `defineEventHandler` do not automatically inherit authentication. You must invoke the proper authorization logic explicitly. Returning `e.stack` from server routes exposes internal paths and system architecture.
**Prevention:** Always invoke `await verifyAdminAccess(event)` at the beginning of sensitive admin API endpoints. Ensure error messages do not return internal system information like `e.stack`.
