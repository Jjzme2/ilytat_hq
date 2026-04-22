## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-04-22 - [Critical] Empty Catch Block Bypassing Authentication
**Vulnerability:** Several admin endpoints (`invite.post.ts`, `message.post.ts`, `user-status.post.ts`, `user-action.post.ts`, `users.get.ts`) were wrapping `verifyAdminAccess` in a `try/catch` block where the `catch` block was completely empty, with a comment `// Local dev fallback`. This meant that if the access check failed (e.g., throwing a 403 or 401 error), the error was swallowed and the rest of the sensitive handler logic executed successfully, bypassing authentication entirely.
**Learning:** Bypassing security checks for local development using empty catch blocks creates a severe risk of deploying completely unprotected admin endpoints to production.
**Prevention:** Do not use empty catch blocks around security validation functions. If local dev bypassing is absolutely necessary, it must explicitly check an environment variable (like `process.env.NODE_ENV === 'development'`) and log a severe warning, though the preferred approach is using proper mocks or test accounts. Security exceptions must be re-thrown or result in an immediate error response (e.g., `throw createError({ statusCode: 403 })`).
