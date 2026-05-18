## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2023-10-27 - O(N^2) Subtask Rendering Bottleneck
**Learning:** Using `.filter()` inside Vue template loops (e.g., `getSubtasks` returning `tasks.value.filter(...)` for each parent task) creates an O(N^2) bottleneck and generates new array references every render, causing potential performance issues and unnecessary child component re-renders.
**Action:** Pre-compute a `Map` grouping items by parentId within a single `computed` property (O(N)), perform O(1) lookups in the template/method, and return a static empty array fallback to prevent new object instantiation.
