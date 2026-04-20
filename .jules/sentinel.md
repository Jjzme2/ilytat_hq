## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2025-02-14 - Information Disclosure in Seed Endpoint
**Vulnerability:** The `/api/admin/seed.ts` endpoint lacked explicit authentication checks and leaked the internal stack trace (`e.stack`) directly in the HTTP 200 response on failure. This allowed potential unauthenticated access to the seeding logic and information exposure of the server internals.
**Learning:** Nuxt API routes do not inherit authentication automatically. While some routes use `ensureAdminInitialized()`, this only configures the Firebase Admin SDK; it does not authenticate the caller. We must manually invoke `verifyAdminAccess(event)` at the start of protected routes and ensure catch blocks use safe error boundaries (like `createError()` from `h3`).
**Prevention:** Always require `await verifyAdminAccess(event)` at the very beginning of administrative API route definitions, catch exceptions with standard `h3` `createError` functions, and omit server internals like `e.stack` from client responses.
