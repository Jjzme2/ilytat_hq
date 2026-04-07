## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-12 - O(N*M) Vue Rendering Bottleneck
**Learning:** Using inline `.filter()` in Vue template interpolations (like `getSubtasks` returning `tasks.value.filter(...)` inside a `v-for`) creates an O(N*M) rendering bottleneck when rendering lists and sub-lists, causing excessive re-evaluations during reactivity updates.
**Action:** Always pre-compute grouped data structures using a `computed` property with a `Map<string, Item[]>` for O(1) grouping lookups when rendering nested items to optimize performance.
