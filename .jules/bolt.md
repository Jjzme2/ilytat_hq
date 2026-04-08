## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-13 - O(N^2) Rendering Bottlenecks in Nested Lists
**Learning:** Using inline array `.filter()` inside Vue `v-for` or `v-if` directives for rendering nested relations (like subtasks of tasks) results in O(N*M) performance during re-renders, where N is the total number of items and M is the number of parent items. The template re-evaluates the `.filter()` call multiple times across the tree whenever the array changes.
**Action:** When rendering nested items (like hierarchical data), avoid inline `.filter()`. Instead, pre-compute the parent-child relationships using a `computed` property that returns a `Map<parentId, Child[]>` for O(1) lookups during rendering.
