## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2024-05-24 - O(N*M) Subtask Rendering Bottleneck
**Learning:** In Vue templates, using inline `.filter()` operations inside `v-for` or `v-if` directives for nested lists (like subtasks within tasks) creates an O(N*M) rendering bottleneck, as the filter executes on every render cycle for every parent item.
**Action:** Pre-compute groupings using a `computed` `Map` for O(1) lookups to avoid redundant array iterations during renders.
