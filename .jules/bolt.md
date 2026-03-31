## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-03-31 - O(N*M) Subtask Rendering Bottleneck
**Learning:** Inline array `.filter()` operations within Vue templates (like `getSubtasks(task.id)` in `v-for`) cause O(N*M) rendering bottlenecks for nested lists.
**Action:** Use a `computed` `Map` to pre-compute groupings, allowing O(1) lookups and preventing unnecessary re-evaluations during render.
