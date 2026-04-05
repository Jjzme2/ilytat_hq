## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-13 - O(N^2) Rendering via Inline Array Filter
**Learning:** Using `array.filter()` inside Vue `computed` properties or methods called within a `v-for` loop (like rendering subtasks by repeatedly filtering the main tasks list) creates a hidden O(N^2) bottleneck.
**Action:** Pre-compute relationships by grouping items into a Map using a `computed` property in O(N) time. Then, lookups within templates or render loops become O(1), significantly improving render performance for large lists.
