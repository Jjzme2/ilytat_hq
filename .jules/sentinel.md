## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-05-29 - Critical Authorization Bypass in Nuxt Server Routes
**Vulnerability:** Empty try/catch blocks swallowed authentication errors from verifyAdminAccess() in protected admin API routes, allowing unauthenticated users to bypass security checks.
**Learning:** Nuxt h3 server routes do not halt execution on swallowed exceptions. Security checks must either allow the exception to propagate or explicitly return/throw errors to prevent execution of sensitive business logic.
**Prevention:** Never wrap critical authorization functions in try/catch blocks that suppress errors without explicitly terminating the request handler.
