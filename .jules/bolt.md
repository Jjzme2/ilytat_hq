## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-12 - Nested array.filter() causing O(N^2) Rendering Bottlenecks
**Learning:** In `app/pages/projects/[id].vue`, filtering for subtasks was done inside `getSubtasks` using `tasks.value.filter()`, which is evaluated for every task in a `v-for` loop. This caused an O(N^2) rendering bottleneck, particularly noticeable with larger task lists.
**Action:** Pre-compute grouped data relationships using `Map`s within `computed` properties instead of filtering arrays inline inside rendering loops. Map lookups provide O(1) reads, reducing total rendering complexity from O(N^2) to O(N).