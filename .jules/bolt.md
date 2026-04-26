## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-12 - Optimize Subtask Rendering in Vue Templates
**Learning:** In Vue templates, using inline array `.filter()` inside `v-for` or `v-if` directives for nested lists (like rendering subtasks for each parent task) causes O(N*M) rendering bottlenecks, as the filter executes repeatedly for every parent item on each reactive update.
**Action:** Pre-compute groupings using a `computed` `Map` for O(1) lookups to reduce nested list rendering complexity to O(N).
