## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2025-02-21 - Authorization Bypass via Swallowed Exceptions
**Vulnerability:** Admin API routes (`server/api/admin/*.ts`) wrapped `verifyAdminAccess(event)` in `try/catch` blocks intended for "local dev fallbacks," but swallowed the exceptions. Because the route handlers continued executing, this allowed unauthenticated or non-admin users to fully bypass authorization.
**Learning:** Wrapping security verification functions in empty `try/catch` blocks neutralizes the protection and guarantees authorization failure since the execution flow isn't interrupted by an exception.
**Prevention:** Never catch and swallow exceptions from authorization middleware or verification functions inside API route handlers. To support local dev without breaking security, explicitly check environment variables (e.g., `if (process.dev)`) to bypass checks rather than swallowing errors blindly.
