## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-10-24 - [Missing Auth and Stack Trace Leak in Admin Seed API]
**Vulnerability:** The `server/api/admin/seed.ts` endpoint failed to check for an admin token (`verifyAdminAccess`) and leaked internal application stack traces (`e.stack`) upon catching an exception.
**Learning:** Adding admin endpoints must rigorously include the `verifyAdminAccess(event)` auth utility check, and APIs must never respond with raw error stacks that can be viewed by unauthenticated users to enumerate internal structures.
**Prevention:** Always include `await verifyAdminAccess(event)` at the beginning of sensitive handlers and avoid returning `e.stack` from `catch` blocks.
