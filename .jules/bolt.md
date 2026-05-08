## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2024-05-18 - Optimize vue v-for rendering
**Learning:** Using `.filter()` inside Vue template loops (e.g. `getSubtasks` function) creates an O(N²) bottleneck and generates new array references on every render, which can cause unnecessary child re-renders.
**Action:** When rendering hierarchical data from a flat array, always pre-compute a `Map` grouping items by their relationship (e.g., `parentTaskId`) inside a single `computed` property (O(N)), and perform O(1) lookups in the template.
