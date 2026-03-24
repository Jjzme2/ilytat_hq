## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-03-24 - [Critical] Fail-Open Tenant Isolation in Firestore Rules
**Vulnerability:** The `isTenantMember(tenantId)` function in `firestore.rules` checked `tenantId == null ||`, allowing unrestricted access when `tenantId` was missing or explicitly passed as null.
**Learning:** Firestore multi-tenant isolation rules must strictly validate the presence and value of the `tenantId`. Checking for nullness without enforcing its required presence introduces a fail-open flaw.
**Prevention:** Always use explicit validation (e.g., `tenantId != null`) when determining access based on multi-tenant identifiers.