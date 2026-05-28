## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-02-14 - [Critical] Missing Authentication in Admin Seed Endpoint
**Vulnerability:** The `server/api/admin/seed.ts` endpoint failed to check authorization, allowing any unauthenticated user to trigger database migrations/seeding. It also leaked full stack traces on error via `e.stack`.
**Learning:** `ensureAdminInitialized()` only configures the Firebase Admin SDK; it does not authenticate the request. Missing an explicit authorization check (`await verifyAdminAccess(event)`) creates a critical authorization bypass vulnerability. Returning `e.stack` in error handling exposes internal implementation details.
**Prevention:** Always invoke `verifyAdminAccess(event)` or `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any protected Nuxt server route. Ensure error responses never expose `e.stack`.
