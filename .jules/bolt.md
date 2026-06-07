## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2024-05-14 - Optimize vue template array filtering bottlenecks
**Learning:** Using `.filter()` inside a template (or inside a method called by a template loop) creates an O(N^2) bottleneck, and additionally creates new array references every render, which can lead to unnecessary re-renders of children components.
**Action:** Pre-compute a `Map` that groups items by property inside a single `computed` property to perform filtering in O(N). Then do an O(1) lookup inside the template, returning a static empty array fallback instead of `[]` to prevent new object instantiation if the map lookup yields no matching values.
