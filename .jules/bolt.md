## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2024-06-20 - Prevent O(N^2) bottlenecks when rendering hierarchical subtasks
**Learning:** Calling `.filter()` on an array inside a Vue `v-for` loop or within a function repeatedly called from the template (e.g., `getSubtasks`) forces an O(N) operation on every iteration, leading to O(N^2) complexity and generating new array references on every render, which may trigger unnecessary child component re-renders.
**Action:** Use a single `computed` property to pre-group items by their parent ID into a `Map` (an O(N) operation), then perform O(1) `Map.get()` lookups from the template. Return a static empty array reference (`const emptyArrayFallback = []`) to avoid instantiating new arrays for missing keys.
