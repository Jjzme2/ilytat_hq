## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-05-23 - [Critical Authorization Bypass in Admin API]
**Vulnerability:** Empty `try...catch` blocks around `verifyAdminAccess(event)` in several `server/api/admin/` endpoints (`invite`, `message`, `user-action`, `user-status`, `users`) caught and swallowed `403 Unauthorized` errors, resulting in complete bypass of admin role checks. Additionally, `seed.ts` lacked authorization entirely and leaked stack traces.
**Learning:** Swallowing authorization errors in Nuxt/Nitro event handlers creates dangerous bypasses, as the function execution continues normally if the error isn't re-thrown.
**Prevention:** Never catch and silence authorization verification functions. Let them throw, or explicitly re-throw a standardized HTTP error (`createError({ statusCode: 403 })`).
