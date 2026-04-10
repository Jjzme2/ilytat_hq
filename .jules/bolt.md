## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2023-10-25 - O(N*M) Subtask Rendering
**Learning:** Using inline `.filter()` within `v-for` or `v-if` directives for rendering nested lists (like subtasks grouped by a parent task ID) causes an O(N*M) rendering bottleneck, as the filter executes completely for every parent task.
**Action:** Pre-compute groupings using a `computed` `Map` for O(1) lookups inside Vue templates to significantly improve rendering performance for large lists with nested items.
