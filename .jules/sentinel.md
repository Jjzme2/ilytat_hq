## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-03-16 - [Critical] Fail-Open Vulnerability in Multi-Tenant Firestore Rules
**Vulnerability:** The `isTenantMember` function in `firestore.rules` checked `tenantId == null` and allowed access if true. This means any document missing a `tenantId` is accessible by any authenticated user.
**Learning:** In multi-tenant systems, access controls must strictly enforce the presence of a tenant ID context. Failing to do so introduces a fail-open state where data without a tenant association becomes universally accessible to all authenticated users.
**Prevention:** All tenant-check functions must explicitly validate `tenantId != null` to prevent fail-open vulnerabilities. Assume that missing data fields should lead to denied access, not granted access.
