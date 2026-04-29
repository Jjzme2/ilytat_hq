## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2025-03-02 - O(N^2) Render Bottleneck in Vue v-for
**Learning:** Using inline `.filter()` operations or methods that return `.filter()` results within a `v-for` loop causes O(N*M) rendering bottlenecks in Vue, as the filter operation runs on every render cycle for each parent item.
**Action:** Pre-compute groupings using a `computed` `Map` for O(1) lookups to avoid redundant iterations and speed up UI rendering, especially for nested lists like tasks and subtasks.
