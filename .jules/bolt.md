## 2025-05-02 - Optimize subtask recursive lookups
**Learning:** Rendering hierarchical data inside a Vue template using a `.filter()` array method on every single item iteration effectively creates an O(N^2) bottleneck. This happens because the filter loop runs over the full N items for every N elements rendered.
**Action:** Always pre-compute a `Map<parentId, Child[]>` using a Vue `computed` property to reduce complexity to O(N) grouping, and then perform an O(1) `.get(parentId)` lookup inside the template rendering loop.
