## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-02-13 - N+1 Transactions When Assigning IDs
**Learning:** In `server/api/admin/users.get.ts`, missing `employeeId`s were generated inside a `Promise.all` `.map` loop using separate `db.runTransaction` calls for each user. This causes an N+1 transaction problem and heavy contention on the tenant`s `counters` document, potentially causing many retries and exceeding database limits when handling multiple missing IDs.
**Action:** Group user updates by their parent scope (e.g. `tenantId`) and perform a single transaction per group to generate missing IDs sequentially.
