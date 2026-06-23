## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2025-02-24 - Authorization Bypass in Admin Endpoints
**Vulnerability:** Found multiple server/api/admin/*.post.ts endpoints that wrapped `verifyAdminAccess(event)` in an empty `try...catch` block (intended as a "local dev fallback"). This silently swallowed authentication/authorization errors (like invalid or missing tokens), allowing the execution to proceed to sensitive admin actions (creating users, sending messages, changing status) without returning a 403 error.
**Learning:** Empty try-catch blocks around security checks create a critical bypass vulnerability. If an error is expected but shouldn't halt execution, it must be explicitly checked and handled. Otherwise, if it's a security guard, it must throw to stop execution.
**Prevention:** Never use empty `catch` blocks around authentication, authorization, or token validation checks. If a fallback is needed for local development, rely on environment variables (`process.env.NODE_ENV === 'development'`) combined with mock user contexts, but in general, security boundaries should be strict and explicitly throw an error (e.g. using `createError({ statusCode: 403 })`).
