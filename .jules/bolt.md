## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2024-04-09 - Prevent O(N*M) Rendering Bottlenecks in Vue Nested Loops
**Learning:** Using inline `.filter()` on reactive arrays inside Vue `v-for` or `v-if` template directives causes an O(N*M) rendering bottleneck because the filter operation is re-evaluated constantly during rendering cycles for each parent item.
**Action:** Always pre-compute grouped items using a `computed` property that builds a `Map` structure. This enables O(1) lookups during rendering via a getter function or by iterating the map directly, significantly improving rendering performance for nested lists like tasks and subtasks.
