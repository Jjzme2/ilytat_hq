## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2024-05-22 - [Path Traversal in R2 Object Keys]
**Vulnerability:** The `server/api/docs.post.ts` endpoint used user-provided formData directly to determine the R2 object key without sufficient sanitization.
**Learning:** This allowed an attacker to use directory traversal characters (e.g. `../`) to save files outside of intended boundaries. Also prepending UUID prevented intentional overwriting of objects or placing in specific prefixes/folders.
**Prevention:** Always sanitize paths/keys to remove directory traversing paths (`../`) while allowing valid folder separators (`/`) for cloud storage systems.
