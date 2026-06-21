## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-06-21 - [Critical Authorization Bypass in Admin Endpoints]
**Vulnerability:** Admin API endpoints contained empty try-catch blocks swallowing `verifyAdminAccess(event)` errors, intending to provide a 'Local dev fallback'. This created a critical authorization bypass allowing unauthenticated access to admin routes.
**Learning:** Wrapping security and authorization checks in empty try-catch blocks neutralizes them entirely. Authorization errors (like 403) must be allowed to propagate.
**Prevention:** Remove 'Local dev fallback' try-catch blocks that wrap critical authorization functions like `verifyAdminAccess`. Ensure authorization errors consistently throw and propagate.
