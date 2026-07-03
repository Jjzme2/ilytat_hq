## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-02-13 - Replace O(N^2) Array.filter with O(1) Map lookup
**Learning:** Using `.filter()` to find children by ID repeatedly during template rendering scales terribly O(N^2) and causes multiple re-evaluations since the arrays returned are new object references each time (unless memoized).
**Action:** When mapping children from a flat list in a component structure, create an O(N) `Map` within a computed property to group by `parentId`, then perform O(1) lookups during rendering, returning a constant `EMPTY_ARRAY` on miss to prevent needless VDOM churn.
