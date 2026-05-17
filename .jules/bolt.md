## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-05-17 - Optimize Subtask Rendering
**Learning:** Filtering an array for subtasks inside a Vue template loop creates an O(N^2) bottleneck and generates new array references every render, which can cause unnecessary child re-renders.
**Action:** Use a computed property with a Map to group subtasks by parent ID in O(N) time, and return a static empty array fallback for tasks with no subtasks to prevent unnecessary object instantiation and re-renders.
