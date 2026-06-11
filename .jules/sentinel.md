## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2025-06-11 - [Missing Admin Route Authentication & Stack Trace Leak]
**Vulnerability:** The `/api/admin/seed` endpoint lacked authentication checks, allowing unauthenticated remote execution of database migrations/seeding. Additionally, errors within the endpoint exposed the raw Node.js `e.stack` internal stack traces to the client response.
**Learning:** Admin endpoints, particularly those interacting with the database, must always strictly verify tokens AND authorization roles (e.g. `verifyAdminAccess`) prior to performing actions or initializing services. Stack traces should never be leaked via API responses since they expose underlying system/framework architecture.
**Prevention:** Always implement shared authorization checks at the top of the request lifecycle in H3/Nitro, and explicitly return sanitized `e.message` or abstracted error responses instead of `e.stack` during catch handling.
