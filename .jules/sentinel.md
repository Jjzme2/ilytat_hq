## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2025-05-10 - CRITICAL: Remove API Authentication Bypass
**Vulnerability:** Authorization checks on server API endpoints (using `verifyAdminAccess`) were wrapped in `try/catch` blocks to bypass auth failures during local development.
**Learning:** Leaving local development bypass mechanisms active allows any external user to exploit administrative endpoints if deployed, compromising the security boundary of the entire API structure.
**Prevention:** Do not swallow errors for required authentication checks. Environment-specific overrides (like local dev fallbacks) should never bypass security validations through silent `catch` blocks on critical routes.
