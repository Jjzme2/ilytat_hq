## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-05-06 - O(N^2) Flat-Array to Hierarchy Rendering in Vue Templates
**Learning:** Using `array.filter()` inside a `v-for` loop (e.g., to find subtasks for a parent task) creates an O(N^2) rendering bottleneck and generates new array references on every render, which can cause unnecessary child component re-renders.
**Action:** Always pre-compute a `Map` grouping items by their parent ID in a single `computed` property (O(N) time) and perform O(1) lookups in the template (e.g., `subtasksByParentId.get(parentId) || []`).
