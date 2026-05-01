## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2024-05-01 - O(n^2) Frontend Subtask Rendering Bottleneck
**Learning:** Found a common performance anti-pattern in `app/pages/projects/[id].vue` where `tasks.value.filter()` was used inside a function `getSubtasks` which was then called inside a `v-for` loop over `topLevelTasks`. This caused an O(n^2) time complexity because for every parent task, the entire task list was iterated over again to find its subtasks. In lists with many tasks, this caused significant sluggishness and main thread blocking during renders.
**Action:** When rendering hierarchical data structures (like tasks and subtasks) from a flat array, always group the children into a `Map` based on `parentId` inside a single `computed` property (O(n)). Then perform lookups by doing `map.get(parentId)` in the template, which is O(1).
