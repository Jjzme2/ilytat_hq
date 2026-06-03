## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2025-02-12 - Authorization Bypass in Admin Routes
**Vulnerability:** Multiple admin server routes (e.g., `/api/admin/verify-access.get.ts`, `/api/admin/invite.post.ts`) used `try/catch` blocks around `verifyAdminAccess(event)` that swallowed errors, effectively bypassing authorization in local/fallback modes but posing a severe risk if pushed to production. The `seed.ts` endpoint was missing authorization entirely.
**Learning:** It's a common anti-pattern to use empty `catch` blocks or fallback true returns to bypass authentication during local development. This creates critical authorization bypass vulnerabilities.
**Prevention:** Do not wrap authentication checks (`verifyAdminAccess`) in `try/catch` blocks that swallow errors. Ensure every protected route explicitly awaits verification without swallowing exceptions.
