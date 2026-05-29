## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-05-29 - [O(N^2) Array Filtering in Template Loops]
**Learning:** Using `.filter()` to derive a subset of items (like subtasks of a parent task) inside a computed property that is invoked within a `v-for` loop creates an O(N^2) bottleneck. It also creates unstable array references that might cause unnecessary child re-renders.
**Action:** Pre-compute a `Map` of the grouped items in a single O(N) pass, then perform O(1) `.get()` lookups returning the exact same array reference (or a static empty array fallback).
