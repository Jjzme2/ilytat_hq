## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-05-21 - Vue Computed Filtering Optimization
**Learning:** In Vue templates, using `.filter()` inside loops (e.g. `v-for`) creates an O(N²) rendering bottleneck and generates new array references per render.
**Action:** Use a pre-computed `Map` grouping within a `computed` property (O(N) initialization, O(1) lookup) and fallback to a static empty array reference to prevent unnecessary child component re-renders.
