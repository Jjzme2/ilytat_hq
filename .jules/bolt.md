## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-13 - N+1 Transactions in Admin User Sync
**Learning:** The `users.get` API was assigning missing `employeeId`s to new users by running a separate Firestore transaction for *every* missing user inside a `Promise.all` loop. Because these transactions all needed to read and increment the same `counters` document for the tenant, this caused massive contention, frequent retries, and potential transaction aborts when multiple users were provisioned simultaneously.
**Action:** When assigning sequential IDs or updating shared counters for multiple entities, group the entities (e.g., by `tenantId`) and execute a *single* transaction to update the counter and all associated entity documents in bulk.
