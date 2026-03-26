## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-03-26 - [Critical] Unprotected Admin Seed Endpoint and Leaked Stack Trace
**Vulnerability:** The `server/api/admin/seed.ts` endpoint completely lacked authentication checks, allowing any unauthenticated user to trigger database seeding migrations. Additionally, the error handler leaked internal server stack traces to the client.
**Learning:** Even internal or admin-focused server routes must explicitly verify authentication and authorization, as they do not inherit these protections automatically. Furthermore, error objects should never be serialized directly to the client as they often contain sensitive system paths or execution states.
**Prevention:** Always invoke `verifyAdminAccess(event)` at the top of protected API routes, and return sanitized error responses (e.g. `error.message` only) to avoid leaking internal details.
