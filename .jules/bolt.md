## 2024-03-18 - Avoid N+1 transaction contention in loops
**Learning:** Running `db.runTransaction` concurrently inside a `Promise.all(...map(...))` creates severe contention and transaction retries/failures when they all try to read and update the same counter document (e.g., assigning incrementing `employeeId` to users in the same `tenantId`).
**Action:** Group items by their parent scope (like `tenantId`) and run a single transaction per group to process all updates in one atomic batch.
