## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-06-05 - Optimize Subtask Rendering with O(1) Lookup
**Learning:** Found an O(N^2) bottleneck inside a v-for loop caused by calling an inline function that filters a reactive array for every parent item (`.filter`). It's important to pre-compute group maps and avoid generating new array references on every function call.
**Action:** Created a computed property mapping items by parent ID using `Map<string, Task[]>` to ensure O(1) lookups during rendering, returning a static empty array fallback (`const EMPTY_SUBTASKS = []`) to prevent Vue from unnecessarily re-rendering empty list child components.
