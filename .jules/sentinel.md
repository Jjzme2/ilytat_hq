## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-06-18 - [CRITICAL] Missing Authentication on Admin Route & Stack Trace Leak
**Vulnerability:** Found a sensitive admin endpoint (`server/api/admin/seed.ts`) that entirely missed calling `verifyAdminAccess`, allowing any unauthenticated user to trigger a database wipe/seed. Additionally, the route was leaking raw server stack traces (`e.stack`) to the client on error.
**Learning:** Always verify that every file in sensitive directories (e.g., `server/api/admin/`) has proper authentication checks in place, as it's easy to miss one file among many. Stack traces must never be returned in API responses.
**Prevention:** Establish mandatory authentication middleware for all `/api/admin/*` routes, and enforce strict error formatting that strips internal error stack traces.
