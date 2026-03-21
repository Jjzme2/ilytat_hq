## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-13 - N+1 Transactions in Map Loop
**Learning:** Assigning auto-incrementing IDs sequentially within a `Promise.all` loop across multiple documents in the same tenant causes massive document contention (retries) on the tenant's counter document, and executes N+1 transactions.
**Action:** Group multiple document updates by their parent scope (e.g., `tenantId`) and perform a single transaction per group, reserving a block of IDs and assigning them within that transaction.
