## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-06-07 - Missing Authentication and Stack Trace Leak in Admin Endpoint
**Vulnerability:** The `server/api/admin/seed.ts` endpoint lacked authentication/authorization (`verifyAdminAccess`) and exposed raw error stack traces to clients in its error handling.
**Learning:** Admin utility scripts and database seed endpoints can sometimes omit authentication if only intended for local use, but when exposed as server routes, they must implement the same robust checks (`verifyAdminAccess`) as other admin endpoints. Additionally, error payloads should strictly avoid returning `e.stack` to prevent internal system detail leakage.
**Prevention:** Always verify that `await verifyAdminAccess(event)` is present in any route located under `server/api/admin/`. Never include `stack: e.stack` in API JSON error responses.
