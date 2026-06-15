## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.
## 2026-02-13 - [CRITICAL] Path Traversal in Document APIs
**Vulnerability:** User-provided `key` parameters in the `/api/docs` endpoints were directly mapped to S3 Object Keys without sanitization, allowing arbitrary directory traversal (e.g. `../../etc`).
**Learning:** External storage paths and keys constructed from user input must always be sanitized to remove directory traversal tokens (`..`, `.`) while preserving valid structure where appropriate.
**Prevention:** Always parse and sanitize file path inputs by removing traversal sequences before passing them to cloud storage or local filesystem APIs.
