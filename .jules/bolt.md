## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-13 - N+1 Transactions When Incrementing Sub-documents
**Learning:** Initializing incrementing document IDs (like `employeeId`) in a simple `.map()` loop caused an N+1 transaction pattern. Because each transaction simultaneously attempted to lock and increment the parent tenant's counter document, this lead to severe contention and failure for multiple writes.
**Action:** When assigning incrementing IDs to multiple documents, avoid N+1 transaction patterns and counter document contention by grouping updates by their parent scope (e.g., `tenantId`) and performing a single batched transaction per group.
