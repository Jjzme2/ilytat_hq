## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-03-21 - [Critical] Fail-Open Vulnerability in Tenant Membership Check
**Vulnerability:** The `isTenantMember` function in `firestore.rules` checked `tenantId == null || ...`. This created a "fail-open" scenario where any document with a `null` or missing `tenantId` would be treated as accessible to any authenticated user, bypassing multi-tenant isolation.
**Learning:** Security rules that implement multi-tenancy must strictly enforce that the required scoping attribute (e.g., `tenantId`) exists and is valid. "Fail-open" logic on missing properties entirely defeats RBAC and tenant boundaries.
**Prevention:** Always explicitly check that scoping properties are present (e.g., `tenantId != null && ...`) in critical authorization functions before performing evaluations.
