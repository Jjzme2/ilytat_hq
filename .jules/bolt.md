## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-13 - Nested O(N*M) Rendering Filters
**Learning:** In Vue templates handling nested structures (like a parent task list containing subtasks), applying `.filter(task => task.parentTaskId === parent.id)` dynamically in the template causes the engine to execute the filter for *each* item rendered. With M parents and N tasks, this runs $O(N \times M)$ times during every render cycle.
**Action:** Pre-compute relationships into an $O(1)$ lookup structure, such as a computed `Map<parentId, Child[]>` using a single $O(N)$ pass, and access it in the template via `map.get(parent.id) || []`.
