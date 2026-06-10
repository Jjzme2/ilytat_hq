## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-02-13 - O(N^2) Template Loop Rendering
**Learning:** Using `.filter()` inside template loops in Vue components creates an O(N^2) rendering bottleneck and causes new array instantiations on every render.
**Action:** Pre-compute a `Map<string, Item[]>` using a `computed` property (O(N) initialization) to perform O(1) lookups in the template, returning a static empty array fallback if the map lookup yields no children.
