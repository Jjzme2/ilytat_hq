## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-05-23 - [Authentication Bypass in Admin API]
**Vulnerability:** Admin API endpoints in `server/api/admin` contained `try/catch` blocks around `verifyAdminAccess(event)` that swallowed errors, creating a critical authorization bypass vulnerability (often intended as a local dev fallback).
**Learning:** Nuxt server routes do not inherit authentication automatically, and swallowing authorization errors allows unauthenticated users to execute administrative actions.
**Prevention:** Explicit authorization checks (e.g., `await verifyAdminAccess(event)`) must be manually invoked and must NOT be wrapped in `try/catch` blocks that swallow errors.
