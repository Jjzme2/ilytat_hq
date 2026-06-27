## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-06-27 - O(N^2) Vue Template Filter Loop
**Learning:** Using `.filter()` inside a Vue template loop (e.g. `v-for`) on a dynamically updated array causes O(N^2) bottlenecks and instantiates new array references each render, risking unnecessary child re-renders.
**Action:** Use a pre-computed `Map` to group items (e.g., by `parentId`) in a single `computed` property (O(N)), and return a static `EMPTY_ARRAY` fallback to avoid returning new empty arrays on every render.
