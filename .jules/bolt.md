## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2024-05-04 - [Vue Template O(N^2) Filter Bottleneck]
**Learning:** Found a specific performance anti-pattern in Vue templates where a method (`getSubtasks`) was called inside a `v-for` loop on top-level tasks to `.filter()` the entire tasks array. This causes an O(N^2) bottleneck and creates new array references on every render, leading to unnecessary reactivity triggers.
**Action:** Always pre-compute a `Map` that groups items by `parentId` using a single `computed` property, allowing O(1) lookups in the template.
