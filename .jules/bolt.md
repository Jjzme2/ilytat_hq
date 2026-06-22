## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-02-12 - O(N^2) Array Filtering in Template
**Learning:** Using `array.filter()` inside a template (or wrapped in a function called by a `v-for`) to resolve hierarchical relationships (like tasks and subtasks) creates an O(N^2) rendering bottleneck and forces new array instantiation on every render, which can cause cascading re-renders.
**Action:** When rendering hierarchical data from a flat array, pre-compute a `Map` grouping items by their parent ID in a single `computed` property (O(N)), perform an O(1) lookup in the template, and return a static empty array fallback to avoid new object references when no children are found.
