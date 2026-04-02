## 2024-03-20 - O(N*M) Rendering Bottleneck with Inline Array Filtering in Vue Templates
**Learning:** Performing inline array operations like `.filter()` within a `v-for` loop (e.g., fetching subtasks for every top-level task) leads to an O(N*M) time complexity during component rendering. This is especially problematic in reactive systems where the list length can change dynamically, as it will trigger multiple re-evaluations.
**Action:** Always pre-compute relationships and groupings using a computed `Map` for O(1) lookups rather than relying on inline `array.filter()` operations.
