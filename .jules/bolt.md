## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2023-10-25 - Vue Template O(N*M) List Filtering Bottleneck
**Learning:** Using `array.filter(item => item.parentId === id)` inside a template helper function like `getSubtasks` (which is called during `v-for` loops or in `v-if` directives) creates an O(N*M) rendering bottleneck, where N is the total items and M is the parent items being rendered. This causes unnecessary full-array iterations on every reactivity cycle.
**Action:** Pre-compute nested list groupings using a `computed` property that constructs a `Map<string, Item[]>`. This allows the template helper function to perform an O(1) `.get(id)` lookup instead, reducing overall render complexity from O(N*M) to O(N).
