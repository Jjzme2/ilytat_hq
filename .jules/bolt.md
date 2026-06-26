## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-06-26 - O(N^2) Template Array Filtering
**Learning:** The `getSubtasks` function in the project view was using `tasks.value.filter()` inside template loops (e.g. `v-if` and `v-for`). This created an O(N^2) bottleneck and generated new array references every render, potentially causing unnecessary reactivity updates.
**Action:** When rendering hierarchical data from a flat array, always pre-compute a `Map` grouping items by parent ID in a single O(N) `computed` property. Then, perform O(1) lookups in the template and return a static empty array fallback for missing keys.
