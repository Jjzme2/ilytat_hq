## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-05-20 - [CRITICAL] Authentication bypass in Admin Endpoints
**Vulnerability:** Admin API endpoints in `server/api/admin/*.ts` silently caught and ignored authorization errors (`verifyAdminAccess`) in a `try...catch` block intended as a "Local dev fallback", allowing unauthenticated access to critical endpoints in production.
**Learning:** Development "convenience" fallbacks that bypass security checks entirely are dangerous. Even if intended for dev, this bypassed the check completely. A better pattern for local dev is using an environment flag explicitly, but for auth, it's best to always mock a token properly instead of bypassing the check.
**Prevention:** Do not use empty `catch` blocks to swallow authorization/authentication errors. Rely on proper staging/local data or environment variables if local dev truly needs a fallback.
