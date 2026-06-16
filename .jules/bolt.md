## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-02-13 - O(N^2) Template Loop Rendering
**Learning:** In Vue, calling `.filter()` inside template loops (e.g. `v-for="sub in getSubtasks(task.id)"` where `getSubtasks` calls `.filter()`) creates an O(N^2) bottleneck and generates new array references on every render, potentially causing unnecessary child re-renders.
**Action:** Pre-compute a `Map` grouping items by ID/parent within a single `computed` property (O(N)), perform O(1) lookups in the template, and return a static empty array fallback to prevent new object instantiation.
