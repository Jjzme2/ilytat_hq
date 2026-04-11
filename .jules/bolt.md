## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-04-11 - O(N*M) Subtask Filtering in Vue Templates
**Learning:** Calling a method that filters an array directly inside a `v-for` or `v-if` directive (like `getSubtasks(parentId)` filtering the entire `tasks` array) causes the array to be traversed for every single parent item. This creates an O(N*M) rendering bottleneck when the list grows.
**Action:** Always pre-compute groupings using a `computed` `Map` for O(1) lookups instead of inline array `.filter()` operations to ensure optimal rendering performance.
