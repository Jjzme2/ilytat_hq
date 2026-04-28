## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-13 - O(N*M) Subtask Rendering Bottleneck
**Learning:** In Vue templates, using inline array `.filter()` operations within a `v-for` or an accessor function called repeatedly (e.g., `getSubtasks(task.id)`) creates an O(N*M) rendering bottleneck. For a list of N parent items, the full array of M items is scanned N times on every render cycle.
**Action:** Pre-compute nested groupings using a `computed` property that returns a `Map<string, T[]>`. This converts the O(N*M) inline filtering into a single O(M) initialization pass, followed by N efficient O(1) map lookups.
