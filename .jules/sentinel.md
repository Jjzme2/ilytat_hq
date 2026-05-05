## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2025-05-05 - Fix Authorization Bypass in API
**Vulnerability:** Multiple server endpoints in `server/api/admin/` had a try/catch block surrounding the `await verifyAdminAccess(event)` method that swallowed exceptions by leaving the catch block empty. This effectively allowed the API endpoints to be reached by any user since an error meant to block access was ignored.
**Learning:** These `try/catch` blocks were intended to support local development workflows but inadvertently created a CRITICAL authorization bypass vulnerability in production as exceptions were completely swallowed.
**Prevention:** Never use empty catch blocks around security enforcement or authorization logic. Ensure development fallbacks are explicitly feature-flagged and do not swallow authentication errors in production configurations.
