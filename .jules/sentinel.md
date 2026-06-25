## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2025-02-12 - Critical Authorization Bypass in Admin Endpoints
**Vulnerability:** Found `verifyAdminAccess` wrapped in an empty `try/catch` block across several admin endpoints (`invite.post.ts`, `message.post.ts`, `user-action.post.ts`, `user-status.post.ts`, `users.get.ts`). This structure, seemingly left over from local development, completely swallowed authentication errors, creating a severe authorization bypass vulnerability that allowed unauthenticated access to admin actions.
**Learning:** Empty `catch` blocks around critical authentication/authorization guards silently nullify the security control, allowing execution to proceed as if the request was authorized.
**Prevention:** Always remove development-only authentication bypass mechanisms before committing. If local testing is needed, it should be handled via a secure mechanism (like an explicitly disabled local test flag checking the environment), not by swallowing authorization exceptions. Never wrap critical security functions in empty `try/catch` blocks.
