## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-02-12 - O(N) Firestore Transaction Contention
**Learning:** During list processing, iterating one-by-one to update user docs via a Firestore transaction (specifically fetching and incrementing a shared counter per user) caused an N+1 contention and significantly degraded performance as records scaled up.
**Action:** Always group records needing sequential ID assignment by their shared parent document (e.g., `tenantId`), and execute a single bulk transaction per parent to pull the counter, increment it for all grouped users, update their user documents, and finally save the latest counter.
