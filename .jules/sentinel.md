## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2025-03-31 - [CRITICAL] Fix authorization bypass in API
**Vulnerability:** API routes wrapped `await verifyAdminAccess(event)` in an empty `try...catch` block (e.g., `try { await verifyAdminAccess(event) } catch { // Local dev fallback }`). This caused the authorization error thrown by `verifyAdminAccess` to be caught and ignored, effectively bypassing all authentication and authorization checks on critical admin endpoints and allowing any user to execute actions.
**Learning:** Nuxt server routes do not inherit authentication automatically, and `h3`'s `defineEventHandler` expects errors to be naturally thrown out of the handler to short-circuit the request and return the proper HTTP status code. Catching the authorization exception without explicitly returning or re-throwing it allows the request to continue execution.
**Prevention:** Never wrap explicit authorization checks in a `try...catch` block unless the `catch` block explicitly re-throws an error or short-circuits the request by returning an error response.
