## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-12 - O(N*M) Inline Filter Rendering
**Learning:** Using inline `.filter()` operations within `v-for` template loops (e.g. `getSubtasks(task.id) => tasks.value.filter(t => t.parentTaskId === parentId)`) creates severe O(N*M) rendering bottlenecks for nested data structures.
**Action:** Pre-compute groupings using a `computed` `Map` to change the lookup time to O(1) per parent, dramatically improving render performance for large lists.
