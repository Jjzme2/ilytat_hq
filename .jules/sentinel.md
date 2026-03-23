## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-03-23 - [Critical] Fail-Open Tenant Isolation
**Vulnerability:** The `isTenantMember` function in `firestore.rules` explicitly allowed access if `tenantId == null`. This meant any document created without a `tenantId` was accessible to *any* authenticated user, completely bypassing multi-tenant isolation.
**Learning:** Firestore rule helper functions must be strictly evaluated for fail-open conditions. A missing attribute (like `tenantId`) should result in a secure default (access denied), not a permissive fallback.
**Prevention:** Always enforce strict `!= null` checks on critical isolation attributes (like `tenantId` or `ownerId`) within authorization helper functions. Ensure tests explicitly attempt to access documents with missing or `null` attributes to verify secure defaults.
