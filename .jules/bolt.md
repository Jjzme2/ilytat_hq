## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-02-12 - Inline filter in Vue template creates O(N*M)
**Learning:** Using inline `.filter()` calls inside Vue templates or functions accessed from `v-for` directives inside a list causes the array to be iterated for every item in the parent loop, resulting in O(N*M) rendering bottlenecks for subtasks or grouped items.
**Action:** Always pre-compute grouped hierarchies using a computed `Map` property in Vue setups to allow for O(1) lookups during the list render loop.
