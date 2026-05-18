## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2024-05-22 - [Critical Authorization Bypass in Admin APIs]
**Vulnerability:** Several Admin API endpoints (`invite.post.ts`, `message.post.ts`, `user-status.post.ts`, `user-action.post.ts`, `users.get.ts`) wrapped `verifyAdminAccess` inside a `try/catch` block that suppressed errors silently to provide a local development fallback. In production, this resulted in unauthenticated access requests succeeding in the handler.
**Learning:** Do not use `try/catch` around authentication/authorization assertions (like `verifyAdminAccess`) in handlers to manage local dev, because catching the error without re-throwing disables the protection in all environments. This creates a severe authorization bypass vulnerability.
**Prevention:** Remove `try/catch` structures from assertions that provide core security logic. Manage environment fallbacks securely inside the auth utility itself, or assert strict local environment contexts, rather than squashing security errors globally in handlers.
