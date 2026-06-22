## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-05-23 - [Critical] Empty try/catch Authorization Bypass
**Vulnerability:** Several admin API endpoints (`server/api/admin/*.ts`) wrapped `verifyAdminAccess(event)` in an empty `try...catch` block. This swallowed the 403 Forbidden error thrown when a user without admin access (or without a valid token) attempted to call the endpoint, resulting in a silent authorization bypass.
**Learning:** Wrapping an authorization check that throws an HTTP error in an empty `try...catch` completely neutralizes the check. The error must be allowed to propagate so Nuxt/Nitro can return the appropriate 401/403 status code to the client.
**Prevention:** Never wrap `verifyAdminAccess(event)` in an empty `try...catch` block. If a local development fallback is truly required, it must be explicitly configured (e.g., checking environment variables) rather than unconditionally swallowing errors.
