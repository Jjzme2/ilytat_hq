## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2024-05-18 - Missing Authentication & Stack Trace Leak in Admin Seed Endpoint
**Vulnerability:** The `/api/admin/seed` endpoint was completely unauthenticated and unauthorized, allowing anyone to trigger database migrations/seeding. Additionally, it leaked the server's internal stack trace (`e.stack`) when an error occurred.
**Learning:** Even utility or setup scripts, especially those under `/api/admin`, must explicitly call authorization middleware (`verifyAdminAccess`) because `ensureAdminInitialized` only initializes the Firebase SDK and performs no access control. Error responses must never expose `e.stack` to prevent leaking internal implementation details.
**Prevention:** Always verify that every endpoint executing sensitive operations includes explicit authentication and authorization checks. Centralize error handling or establish a strict pattern of returning only generic, safe error messages to clients.
