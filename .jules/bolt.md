## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-04-30 - O(N*M) Rendering in Nested Lists
**Learning:** In Nuxt/Vue, placing an array `.filter()` inside a `v-for` or `v-if` directive for nested list rendering (like subtasks) creates an O(N*M) performance bottleneck, as the array is re-scanned completely on every render cycle.
**Action:** Always pre-compute group relationships using a `computed` Map. This replaces O(N^2) array filter scans with O(1) Map lookups, significantly improving rendering performance for large lists.
