## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-12 - Vue Template Rendering O(N*M) Bottlenecks
**Learning:** In Vue templates containing nested lists (like top-level tasks rendering subtasks via a `getSubtasks` function), using `array.filter()` inline or in a simple wrapper function causes an O(N*M) rendering bottleneck, evaluating the filter function across the entire array for every single list item when the array changes.
**Action:** When rendering nested lists, pre-compute groupings using a `computed` `Map` for O(1) lookups during rendering to optimize template efficiency and avoid redundant traversals.
