## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-02-12 - Vue Template Array Filtering (O(N^2))
**Learning:** Using `.filter()` inside Vue template loops (or helper functions called repeatedly during rendering) creates an O(N^2) bottleneck and instantiates new array references every render. This forces unnecessary work and potentially triggers child component re-renders.
**Action:** When rendering hierarchical data (like tasks and subtasks) from a flat array, pre-compute a `Map` grouping items by `parentId` within a single `computed` property (O(N)), perform O(1) lookups in the template, and return a static empty array fallback.
