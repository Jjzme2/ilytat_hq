## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2025-05-30 - [Fix Authorization Bypass in Admin Routes]
**Vulnerability:** Admin API endpoints bypassed authorization by catching and swallowing errors from `verifyAdminAccess(event)` under the guise of "Local dev fallback".
**Learning:** Nuxt server routes do not inherit authentication automatically. The authorization checks must be manually invoked and errors must be propagated to prevent critical authorization bypass. Wrapping auth checks in try/catch and swallowing the error is a critical risk.
**Prevention:** Always ensure that authentication and authorization checks at the start of API routes throw errors on failure and that these errors are not caught and swallowed by the route logic itself.
