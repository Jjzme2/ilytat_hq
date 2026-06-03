## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-06-03 - Optimize Subtask Rendering
**Learning:** Filtering a flat array in a Vue template method (e.g. `getSubtasks(taskId)` called per rendered task item) causes an O(N^2) bottleneck and unnecessary array instantiation per-child render when building deeply nested lists, such as subtasks within tasks.
**Action:** Replaced `.filter` with a single computed property mapping `parentId` to child `Task[]` elements (using `Map`). Returns an existing `Task[]` or a shared, statically defined empty array fallback, reducing algorithmic complexity to O(N) and avoiding re-renders.
