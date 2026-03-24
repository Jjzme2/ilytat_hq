## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-13 - N+1 Firestore Transactions on Shared Counters
**Learning:** In `server/api/admin/users.get.ts`, mapping over users and executing a `db.runTransaction` concurrently to assign incrementing `employeeId`s causes massive transaction contention. Each transaction tries to read and update the same shared `tenantMetaRef` counter document simultaneously, leading to a N+1 transaction bottleneck and potential retry storms.
**Action:** When assigning incrementing IDs to multiple documents, group the updates by their parent scope (e.g., `tenantId`). Execute a single transaction per group, pulling the counter once, iterating over the grouped users sequentially to assign IDs and collect writes, and finally doing one write to update the counter.
