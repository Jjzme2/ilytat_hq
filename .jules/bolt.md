## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2023-10-27 - [Vue] Avoid `.filter()` in template loops
**Learning:** Using `.filter()` inside methods called within template loops (like `v-for="sub in getSubtasks(task.id)"` where `getSubtasks` calls `tasks.value.filter(...)`) creates an O(N^2) performance bottleneck. It also instantiates new array references every render cycle, leading to potential unnecessary component re-renders and memory churn.
**Action:** Always pre-compute grouped data using a single `computed` property with a `Map` (O(N) operation). Then, perform O(1) lookups using the Map during rendering, returning a static empty array (`const EMPTY: Task[] = []`) if no matching items exist to prevent new object allocations on cache misses.
