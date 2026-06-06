## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-02-12 - Prevent O(N^2) Re-renders with Map
**Learning:** When rendering hierarchical data (e.g., tasks and subtasks) from a flat array in Vue, using `.filter()` inside template loops or computed getters that run per-item creates an O(N^2) bottleneck. Additionally, it generates new array references every render, potentially breaking memoization and causing unnecessary child component re-renders.
**Action:** Pre-compute a `Map` grouping items by `parentId` within a single `computed` property (O(N)), perform O(1) lookups in the template/getter, and return a static empty array fallback (`[]`) to prevent new object instantiation if the map lookup yields no children.
