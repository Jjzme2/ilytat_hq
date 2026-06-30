## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-02-12 - O(N^2) Vue Template Subtask Filtering
**Learning:** Using `.filter()` inside a getter/function called directly from a Vue template loop (e.g. `getSubtasks(task.id)`) creates an O(N^2) operation and generates new array references on every single render cycle, forcing Vue to unnecessarily re-evaluate all child components.
**Action:** When rendering hierarchical data (e.g., tasks and subtasks) from a flat array in Vue, always pre-compute a `Map` grouping items by `parentId` within a single `computed` property (O(N)), perform O(1) lookups in the template getter, and importantly, return a constant static empty array fallback (`[]`) to prevent new object instantiation if the map lookup yields no children.
