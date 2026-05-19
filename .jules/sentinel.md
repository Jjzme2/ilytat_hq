## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2025-02-12 - Critical Authorization Bypass via Empty Try/Catch
**Vulnerability:** Several admin API endpoints wrapped their authorization check (`await verifyAdminAccess(event)`) in a try/catch block that silently ignored errors to provide a "local dev fallback". This allowed unauthenticated and unauthorized requests to completely bypass security controls and perform administrative actions (e.g. creating users, messaging, changing statuses).
**Learning:** Security checks that return or throw errors must be strictly enforced on server endpoints. The lack of environment-specific gating meant that this "dev fallback" was active in all environments, including production.
**Prevention:** Never wrap critical authorization or authentication functions in try/catch blocks that swallow errors, even for development purposes. Instead, use proper environment flags (e.g. `process.env.NODE_ENV === 'development'`) combined with separate local mock handlers, or simply enforce token requirements via emulators.
