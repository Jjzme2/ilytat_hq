## 2024-05-22 - [Missing Authentication in Document API]
**Vulnerability:** The `server/api/docs` endpoints (GET, POST, DELETE) lacked authentication checks, allowing unrestricted access to sensitive document storage (R2 bucket).
**Learning:** Nuxt server routes do not inherit authentication automatically. `server/utils/adminAuth.ts` exists but was not utilized in these endpoints.
**Prevention:** Always invoke `verifyAdminToken(event)` at the beginning of `defineEventHandler` for any API route that handles sensitive data or operations.
## 2026-02-13 - [Critical] Unprotected S3 Proxy Endpoint
**Vulnerability:** The `server/api/docs.get.ts` endpoint proxied requests to Cloudflare R2 without any authentication or authorization checks.
**Learning:** Server-side API routes that act as proxies to external storage must always validate authentication before forwarding requests. Relying on obfuscated URLs is not security.
**Prevention:** Always add `verifyAdminToken` or equivalent middleware at the start of any server-side API handler that accesses sensitive data.

## 2025-05-17 - Prevent Path Traversal in Cloudflare R2 Endpoints
**Vulnerability:** Path traversal vulnerability in `/api/docs` endpoints due to lack of sanitization on user-supplied `key` and `prefix` fields, which are directly used as parameters for R2 object commands (PutObject, GetObject, DeleteObject, ListObjectsV2).
**Learning:** Even though AWS SDK commands require specific "Bucket" and "Key" arguments, a malicious key string like `../sensitive/file.txt` or `//file.txt` could manipulate the target paths within the S3/R2 storage namespace, potentially exposing unintended objects or overwriting data in different directories depending on bucket configurations.
**Prevention:** Always sanitize cloud storage keys constructed from user input (query parameters or form data) by removing traversal sequences (`../`), consecutive slashes (`//`), and leading slashes before invoking AWS SDK S3 commands.
