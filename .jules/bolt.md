## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-13 - N+1 Firestore Transactions on Counter Updates
**Learning:** Initiating separate, concurrent Firestore transactions for assigning incrementing IDs to users in the same `tenantId` leads to massive N+1 lock contention on the tenant's `counters` document, which severely degrades performance.
**Action:** When assigning incrementing IDs to multiple documents, group updates by their parent scope (e.g., `tenantId`) and perform a single transaction per group.
