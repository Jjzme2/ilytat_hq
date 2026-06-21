## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-06-21 - O(N^2) Template Loops
**Learning:** Rendering hierarchical data from a flat array using `.filter()` inside a Vue template loop creates an O(N^2) bottleneck and generates new array references every render, causing unnecessary re-renders.
**Action:** Pre-compute a `Map` grouping items by parentId within a single `computed` property (O(N)), perform O(1) lookups in the template, and return a static empty array fallback to prevent new object instantiation if the map lookup yields no children.
