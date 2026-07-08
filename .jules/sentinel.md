## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-02-14 - [Critical] Unprotected Admin Seed Endpoint and Info Leak
**Vulnerability:** The `server/api/admin/seed.ts` endpoint was lacking authentication (auth bypass) and it leaked server stack traces in error responses (`stack: e.stack`).
**Learning:** Initializing the Firebase Admin SDK (`ensureAdminInitialized`) does NOT authorize requests. Calling an initialization function does not verify the user. Also, raw stack traces should never be exposed to clients.
**Prevention:** Always explicitly call `verifyAdminAccess(event)` at the top of admin API handlers after initialization. Never return `e.stack` in error objects.
