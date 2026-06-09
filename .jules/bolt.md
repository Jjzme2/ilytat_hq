## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2025-02-13 - Optimize Vue Template Filtering Bottlenecks
**Learning:** Filtering flat arrays (e.g. `tasks.value.filter(t => t.parentId === id)`) directly within Vue template loops creates an $O(N^2)$ operation that recalculates and allocates new array references on every render cycle, triggering unnecessary re-renders in child components.
**Action:** Always pre-compute grouped hierarchical data using a `computed` Map for $O(N)$ initialization and $O(1)$ lookups in templates, and provide a static empty array fallback (`const EMPTY_ARRAY = []`) for unpopulated keys to ensure referential stability and prevent downstream reactivity cascades.
