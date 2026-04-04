## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-04-04 - Unauthenticated Server-Side AI Migration/Seed Route
**Vulnerability:** The `server/api/admin/seed.ts` route exposed database seeding functionality without authentication (using only `ensureAdminInitialized()`). It also returned the unhandled error stack trace (`e.stack`) to clients on failure.
**Learning:** Nuxt API routes don't automatically enforce authorization based on location (like `api/admin`). `ensureAdminInitialized()` prepares the Firebase Admin SDK but does not protect the route. Stack traces leaking through simple JSON response wrappers is an easy mistake to make when catching typed errors.
**Prevention:** Always explicitly invoke a route guard like `await verifyAdminAccess(event)` at the top of protected route handlers. Never blindly serialize the whole error object or its `stack` property in API catch blocks.
