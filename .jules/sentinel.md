## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-04-16 - [Missing Authentication in Admin Seed API & Info Disclosure]
**Vulnerability:** The `server/api/admin/seed.ts` endpoint lacked authentication checks, potentially allowing unauthorized execution of the seed/migration script. Additionally, it explicitly exposed `e.stack` in error responses, leaking server internals.
**Learning:** Nuxt server routes do not inherit authentication automatically. While `ensureAdminInitialized()` configures the Firebase Admin SDK, it does not provide authentication checks. Also, catching exceptions shouldn't log stacks to the user.
**Prevention:** Always invoke `verifyAdminAccess(event)` at the beginning of `defineEventHandler` for any administrative API route. Return generic error fields (like `e.message`) rather than full stack traces.
