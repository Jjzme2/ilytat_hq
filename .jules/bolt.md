## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-02-13 - O(N*M) Nested List Rendering
**Learning:** Using an inline `.filter()` operation (e.g., `tasks.filter(t => t.parentTaskId === id)`) inside a nested Vue `v-for` or `v-if` loop creates an O(N*M) performance bottleneck where the full list is iterated for each parent item during every render cycle.
**Action:** Always pre-compute groupings using a `computed` `Map` for O(1) lookups when rendering nested items like subtasks or comments to prevent re-render bottlenecks.
