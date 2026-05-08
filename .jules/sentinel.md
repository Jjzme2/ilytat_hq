## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-05-24 - [CRITICAL] Authorization Bypass in Admin Endpoints
**Vulnerability:** Several admin endpoints wrapped the `verifyAdminAccess` check inside a `try...catch` block with an empty `catch` block (labeled as `// Local dev fallback`). This completely negated the authorization check as the error thrown by `verifyAdminAccess` was swallowed, allowing unauthenticated requests to continue executing admin actions.
**Learning:** Wrapping security and authorization checks in `try...catch` without explicitly handling and rethrowing errors is a critical anti-pattern. Fallbacks for local development should never circumvent security checks directly in production code.
**Prevention:** Do not wrap authentication or authorization functions like `verifyAdminAccess(event)` in `try...catch` blocks unless you intend to log and immediately throw an error to halt the request.
