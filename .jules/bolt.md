## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-23 - O(N^2) Vue Rendering in Nested Lists
**Learning:** Rendering nested lists (like tasks and subtasks) using an inline `array.filter()` inside a `v-for` loop causes O(N*M) rendering bottlenecks because the entire array is re-filtered for every parent item.
**Action:** Always pre-compute groupings using a `computed` `Map<string, Item[]>` for O(1) lookups instead of filtering the array inside the template or computed methods called from the template.