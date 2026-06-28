## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2026-02-14 - [Critical] Authorization Bypass in Admin API
**Vulnerability:** Multiple endpoints in `server/api/admin/` invoked `await verifyAdminAccess(event)` inside an empty `try/catch` block. This swallowed the 403 Forbidden error thrown when authentication failed or the user lacked admin privileges, effectively bypassing the authorization check entirely.
**Learning:** Security and authentication middleware functions that throw errors to reject requests must never be wrapped in empty `try/catch` blocks (often left over from local development workarounds), as this nullifies their protective function and allows the execution flow to continue.
**Prevention:** Never use empty `try/catch` blocks around authentication or authorization guards. Always ensure that exceptions thrown by such functions are either unhandled (allowing the framework to return a proper HTTP error response) or properly handled and re-thrown.
