## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2025-02-12 - Prevent Vue Render Bottlenecks with O(N) Maps
**Learning:** In Vue, calling `.filter()` repeatedly inside templates (or inside getter methods called by `v-for`) creates an O(N^2) bottleneck and instantiates new array references every render, which ruins prop equality and forces child components to re-render needlessly.
**Action:** Always pre-compute a `Map` that groups items by parent ID (or category) inside a single `computed` property in O(N) time. Then perform O(1) `.get(id)` lookups and fallback to a static global `EMPTY_ARRAY` constant to maintain reference stability and prevent unnecessary re-renders.
