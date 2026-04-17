## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-04-17 - O(N*M) Rendering in Vue v-for
**Learning:** Calling  iteratively inside a `v-for` template directly on a reactive array (like filtering for subtasks based on a parent ID) causes an O(N*M) performance bottleneck, as the filter executes on every render cycle for every parent.
**Action:** Always pre-compute grouped data relationships using a `computed` `Map` to ensure O(1) lookups during template rendering, limiting the computational overhead to only when the underlying reactive array changes.
## 2026-02-13 - O(N*M) Rendering in Vue v-for
**Learning:** Calling `.filter()` iteratively inside a `v-for` template directly on a reactive array (like filtering for subtasks based on a parent ID) causes an O(N*M) performance bottleneck, as the filter executes on every render cycle for every parent.
**Action:** Always pre-compute grouped data relationships using a `computed` `Map` to ensure O(1) lookups during template rendering, limiting the computational overhead to only when the underlying reactive array changes.
