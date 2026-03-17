## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-03-17 - [CRITICAL] Fail-Open Multi-Tenant Authorization in Firestore Rules
**Vulnerability:** The `isTenantMember(tenantId)` function in `firestore.rules` allowed authorization if `tenantId == null`. This meant that any query explicitly omitting or providing a null `tenantId` could bypass tenant isolation for documents relying on this function.
**Learning:** In multi-tenant environments relying on Firestore rules, explicit checks (`tenantId != null`) are required to prevent 'fail open' logic where missing parameters grant access rather than deny it.
**Prevention:** Always ensure tenant-check functions strictly enforce `tenantId != null` to prevent 'fail open' vulnerabilities. Treat missing scope as unauthorized.
