## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-06-30 - [CRITICAL] Authorization Bypass via Swallowed Authentication Errors
**Vulnerability:** Empty `try...catch` blocks around `verifyAdminAccess(event)` in `server/api/admin/*.ts` files intended for local development effectively bypassed authentication and authorization, allowing unauthorized users to access sensitive admin actions.
**Learning:** Wrapping security and authorization checks in empty `try...catch` blocks swallows crucial security exceptions like 403 Forbidden, turning an intended local dev convenience into a critical security flaw in production.
**Prevention:** Never wrap critical authorization guards (e.g. `verifyAdminAccess`) in empty `try...catch` blocks. The thrown H3Error must be allowed to propagate to correctly deny the request. Local dev environments must instead provide actual valid mock tokens or mock the auth utility if required.
