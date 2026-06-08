## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-06-08 - Optimize Subtask Filtering
**Learning:** Re-evaluating `.filter()` within Vue template loops (via helper functions like `getSubtasks(parentId)`) creates an O(N^2) rendering bottleneck and instantiates new array references every render, which can cause unnecessary child component re-renders.
**Action:** Pre-compute a `Map<string, Item[]>` grouping items by their `parentId` within a single `computed` property (O(N)), and perform O(1) lookups in the template. Return a static empty array fallback (`const EMPTY_ARRAY = []`) when the lookup yields no children to avoid new object instantiation.
