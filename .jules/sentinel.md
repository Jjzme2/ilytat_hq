## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2025-02-14 - [CRITICAL] Fix Authorization Bypass in Admin API Routes
**Vulnerability:** Multiple `server/api/admin/*.ts` endpoints wrapped `verifyAdminAccess(event)` in an empty `try...catch` block (intended for local dev). This silently swallowed authentication failures, allowing any unauthenticated user to execute admin endpoints.
**Learning:** Security middleware and access checks must never be bypassed in production code using empty catch blocks. A 403 or 401 error must always be allowed to propagate.
**Prevention:** Remove all empty catch blocks around `verifyAdminAccess` and ensure the function strictly throws an exception if authorization fails.
