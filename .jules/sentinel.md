## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-05-23 - [Critical] Admin API Authorization Bypass via Error Swallowing
**Vulnerability:** Multiple endpoints in `server/api/admin/` had a `try { await verifyAdminAccess(event) } catch { // Local dev fallback }` pattern that silently ignored authorization failures instead of throwing an error.
**Learning:** Empty catch blocks around security checks completely disable the check, resulting in critical authorization bypasses. Fallbacks for local development must be explicitly handled via configuration or mock services, never by ignoring security exceptions in production code.
**Prevention:** Always re-throw errors or return a `403 Unauthorized` response when authentication/authorization checks fail. Never use empty catch blocks around security-critical code.
## 2024-05-23 - [Medium] Information Disclosure in Seed API
**Vulnerability:** The `server/api/admin/seed.ts` endpoint returned `e.stack` in its JSON error response when an exception occurred.
**Learning:** Exposing stack traces to the client can reveal internal system paths, dependency versions, and architectural details to potential attackers.
**Prevention:** Never include `e.stack` in API responses. Standardize error handling to return generic, safe error messages.
