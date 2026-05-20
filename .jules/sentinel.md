## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-05-20 - [CRITICAL] Authorization Bypass via Swallowed Exceptions
**Vulnerability:** Admin API endpoints (`invite`, `message`, `user-status`, `user-action`, `users`) wrapped the `await verifyAdminAccess(event)` call in a `try...catch` block that did not re-throw errors, intending to provide a "Local dev fallback". This allowed any unauthenticated user or user with an invalid token to bypass the authorization check because the 401/403 exceptions were silently swallowed.
**Learning:** Security verification functions that enforce access control by throwing exceptions must never be wrapped in empty catch blocks, even for development conveniences.
**Prevention:** Remove the `try...catch` blocks so that `verifyAdminAccess` can properly throw and abort requests from unauthorized users. Development overrides should be handled inside the authentication utility itself using proper environment variable checks, not by ignoring errors at the call site.
