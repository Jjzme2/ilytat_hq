## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-03-23 - Avoid N+1 Transactions for Incrementing IDs
**Learning:** Assigning incrementing IDs (like `employeeId`) one by one inside a loop using individual Firestore transactions creates an N+1 performance bottleneck and causes severe counter document contention.
**Action:** When assigning incrementing IDs to multiple documents, always group the updates by their parent scope (e.g., `tenantId`) and perform a single batch transaction per group to read the counter once, assign all IDs sequentially in memory, and update the counter and documents simultaneously.
