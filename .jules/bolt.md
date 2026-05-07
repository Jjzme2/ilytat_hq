## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2023-10-27 - Vue Template Array Filtering O(N^2) Anti-Pattern
**Learning:** Using `.filter()` inside `v-for` loops or helper methods called during template rendering creates an O(N^2) bottleneck, especially for hierarchical data like tasks/subtasks. Furthermore, `.filter()` returns a new array reference every render, potentially causing unnecessary re-renders in child components.
**Action:** Pre-compute a `Map` grouping items by their relationship (e.g., `parentId`) within a single `computed` property (O(N)), and perform O(1) lookups in the template. Avoid using `typeof ref.value` as a generic type parameter for the Map, use the underlying type instead.
