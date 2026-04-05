## 2024-05-24 - Unauthenticated Admin Seed Endpoint and Error Leak
**Vulnerability:** The `/api/admin/seed.ts` endpoint was missing an authorization check, allowing unauthenticated requests to trigger database seeding. Additionally, the catch block leaked `e.stack` in the JSON response, exposing internal server state.
**Learning:** In Nuxt/h3, API endpoints do not automatically inherit authentication. We must manually call `verifyAdminAccess(event)` and catch/throw proper `createError` to protect the route.
**Prevention:** Always verify that every administrative endpoint explicitly calls `verifyAdminAccess` and ensure error handlers only return safe properties (like `e.message`) without the `stack`.
