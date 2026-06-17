## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2024-05-24 - [CRITICAL] Unauthenticated Admin Route & Error Info Leakage
**Vulnerability:** The `/api/admin/seed` API route was missing the required `verifyAdminAccess` authorization check, making it globally accessible to trigger database seed/migration operations without an auth token. In addition, the route leaked raw server errors containing stack traces (`e.stack`) directly in the HTTP response JSON.
**Learning:** All `server/api/admin/` routes must manually call `verifyAdminAccess(event)` at the beginning of their execution; relying solely on `ensureAdminInitialized()` only prepares the Firebase Admin SDK but does not protect the route. Internal exceptions must also be caught and wrapped in `createError` to prevent sensitive internal stack data from bleeding into client responses.
**Prevention:** Always wrap admin route execution with `verifyAdminAccess(event)`. Never map `e.stack` in API responses; instead, log it internally and use `createError({ statusCode: 500, statusMessage: ... })`.
