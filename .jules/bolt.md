## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2024-05-09 - Vue Template O(N^2) Bottleneck Avoidance
**Learning:** Calling `.filter()` inside a `v-for` loop on a flat array to render nested structures (like subtasks) creates an O(N^2) bottleneck and generates new array references every render, which can cause performance issues as the list grows.
**Action:** Pre-compute a `Map` grouping items by `parentId` within a single `computed` property (O(N)), and perform O(1) lookups in the template. Return a static empty array fallback to prevent new object instantiation.
