## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2023-10-27 - O(N^2) Array Filter in Template Loop
**Learning:** Using inline `.filter()` inside Vue template loops (e.g., `v-for="sub in getSubtasks(task.id)"` where `getSubtasks` returns `tasks.value.filter(...)`) causes O(N^2) bottlenecks and returns new array references on every render, leading to unnecessary component re-renders.
**Action:** Always pre-compute grouped data using a `Map` within a `computed` property (O(N)), perform O(1) lookups in the template, and return a static empty array reference (`[]`) to prevent new object instantiation if the lookup misses.
