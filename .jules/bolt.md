## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-07-04 - Group employeeId assignment transactions
**Learning:** The admin/users.get API suffered from N+1 transaction contention when many new users for the same tenant needed an employeeId, as it triggered simultaneous transactions on the shared tenant counter.
**Action:** Optimize sequential assignments by grouping users by tenantId and executing a single Firestore transaction per tenant group to increment shared counters and update user documents in bulk.
