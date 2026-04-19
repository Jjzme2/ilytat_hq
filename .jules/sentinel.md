## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-04-19 - [Critical] Empty Catch Blocks Around Auth Checks
**Vulnerability:** Multiple admin API routes had `try { await verifyAdminAccess(event) } catch { // Local dev fallback }` blocks.
**Learning:** Swallowing authorization exceptions with empty catch blocks allows unauthenticated or unauthorized requests to bypass security checks and execute admin logic. This is a critical authorization bypass vulnerability.
**Prevention:** Authentication/authorization checks must throw unhandled errors or explicitly reject the request when they fail. Never use empty catch blocks around security enforcement functions.
