## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-02-13 - [Critical] Authentication Bypass and Information Leak in Admin APIs
**Vulnerability:** Several admin routes (`invite.post.ts`, `message.post.ts`, `user-status.post.ts`, `user-action.post.ts`, `users.get.ts`, and `verify-access.get.ts`) were wrapping `verifyAdminAccess` inside a `try/catch` block that suppressed 403 errors by providing a "local dev fallback". Additionally, the `seed.ts` file lacked authorization altogether and logged sensitive stack traces back to the user upon an exception.
**Learning:** Suppressing or downgrading authentication failures using `try/catch` logic explicitly creates authorization bypass vulnerabilities in production environments unless it is heavily gated with an `isDev` check. Furthermore, API routes that interact with internal database or admin operations (`seed.ts`) require strict role-based access control, and error handling must never expose server internals (`e.stack`) directly in API responses.
**Prevention:** Avoid writing local development bypasses for security-critical pathways within production code files. Enforce `verifyAdminAccess` directly at the top of protected handler functions. Standardize safe error boundaries to avoid passing full trace objects.
