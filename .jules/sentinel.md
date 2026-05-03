## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-10-27 - [Authorization Bypass via Local Dev Fallbacks]
**Vulnerability:** Critical authorization bypass in multiple admin API routes where `verifyAdminAccess` errors were swallowed in a `try/catch` block with a `// Local dev fallback` comment or empty catch, inadvertently opening the endpoints to unauthorized access in production.
**Learning:** Development convenience fallbacks (especially those that bypass auth/authz checks by ignoring thrown errors) must never be committed to production code, as they bypass critical security checks globally.
**Prevention:** Remove all such fallbacks. Use separate environment setups, mocking at the entry point for local dev, or valid test accounts, rather than swallowing authorization errors in the main code path.
