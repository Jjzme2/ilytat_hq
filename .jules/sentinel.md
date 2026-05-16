## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-05-16 - Fix Authorization Bypass in Admin Endpoints
**Vulnerability:** Authorization checks (verifyAdminAccess) in multiple admin API endpoints were wrapped in try...catch blocks that swallowed exceptions.
**Learning:** The try/catch block meant unauthorized users (or unauthenticated requests) would trigger an error in verifyAdminAccess, but the error was caught and ignored, allowing the code to continue execution and grant unauthorized access to sensitive admin operations.
**Prevention:** Do not wrap security validation or authorization functions in try...catch blocks that suppress errors. Always allow authorization exceptions to propagate or explicitly re-throw an HTTP 403 error.
