## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-13 - O(N^2) Rendering Bottleneck in Nested Vue Lists
**Learning:** Using an inline array `.filter()` within a helper method (e.g., `getSubtasks`) that is called inside a `v-for` loop causes an O(N^2) operation on every render cycle, leading to severe performance degradation with large lists.
**Action:** Pre-compute grouped relationships using a `computed` `Map` to perform the grouping in O(N) time when data changes, allowing the template to perform O(1) lookups during rendering.
