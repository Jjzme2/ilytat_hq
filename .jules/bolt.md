## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2024-05-18 - Optimize hierarchical task rendering
**Learning:** Using `.filter()` inside template loops or computed properties returned by functions (like `getSubtasks(parentId)`) for hierarchical data causes an O(N^2) bottleneck and generates new array references on every render, triggering unnecessary child re-renders.
**Action:** Pre-compute a `Map` grouping items by their parent ID within a single O(N) `computed` property, and perform O(1) lookups in the template. Return a static empty array fallback to prevent new object instantiation if the map lookup yields no children.
