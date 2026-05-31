## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-05-31 - O(N^2) Bottleneck in Vue Template Loops
**Learning:** Using `array.filter()` inside a Vue template loop (e.g., `v-for` or `v-if`) creates an O(N^2) bottleneck and instantiates new arrays every render cycle.
**Action:** Always pre-compute grouped data into a `Map` within a `computed` property (O(N) time) and use the Map for O(1) lookups in the template. Return a static empty array if no matches are found to prevent unnecessary array instantiation.
