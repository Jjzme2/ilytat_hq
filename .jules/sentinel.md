## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2026-05-21 - Fix Admin Authorization Bypass Vulnerability
**Vulnerability:** Several API files under `server/api/admin` contained a try/catch block around `await verifyAdminAccess(event)` which swallowed the error for local dev fallbacks. This allowed unauthenticated users to bypass the check and hit admin logic.
**Learning:** Never swallow security checks (like authentication or authorization) without throwing an error to block the request. Wrapping auth checks in try/catch to silently handle dev environments creates a critical authorization bypass vulnerability.
**Prevention:** Always ensure `verifyAdminAccess(event)` does not swallow the error. If a local dev environment needs a bypass, it must be explicit, conditional (e.g., `process.env.NODE_ENV !== 'production'`), and loud, rather than silently catching exceptions in production.
