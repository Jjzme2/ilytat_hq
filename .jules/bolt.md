## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2024-05-15 - Vue Template List Filtering Performance
**Learning:** Avoid using inline array `.filter()` inside `v-for` or `v-if` directives for nested lists (like subtasks). This causes O(N*M) rendering bottlenecks where the entire list is iterated for each parent item during every render cycle.
**Action:** Pre-compute groupings using a `computed` property that creates a `Map` (e.g. `Map<parentId, Item[]>`) to enable O(1) lookups during template rendering.
