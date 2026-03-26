## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-13 - N+1 Transactions in Promise.all
**Learning:** Automatically assigning IDs (like `employeeId`) within a `Promise.all` loop across many users triggers a massive N+1 query penalty and severe lock contention on counter documents within Firestore, often leading to transaction failures and retries under load.
**Action:** When performing assignments that update a common counter, group the updates by their parent scope (e.g., `tenantId`) and execute a single batched transaction per scope instead of N parallel transactions.
