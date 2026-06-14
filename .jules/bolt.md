## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2025-02-14 - O(N^2) Filter bottlenecks in Vue computed loop getters
**Learning:** Returning array results from a function using `.filter()` called inside a `v-for` template loop (e.g., `<div v-for="sub in getSubtasks(task.id)">`) generates new array references every render pass and operates in $O(N^2)$ time relative to the total elements. If a component frequently rerenders, this quickly becomes a critical UI thread bottleneck.
**Action:** Instead, pre-compute a `Map` that groups the elements by parent ID within a single `computed` property ($O(N)$), perform $O(1)$ `map.get()` lookups in the template function, and always return a static empty array fallback (`[]` stored outside the function) if the lookup misses to prevent new reference instantiation for empty states.
