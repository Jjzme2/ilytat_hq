## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-12 - Nested List Vue Rendering O(N*M)
**Learning:** Using an inline array filter within nested Vue template rendering loops (e.g. `v-for="sub in tasks.value.filter(t => t.parentTaskId === task.id)"`) leads to O(N*M) processing during rendering, creating significant performance overhead.
**Action:** When rendering nested items based on a parent/child relationship, always pre-calculate groupings into a `computed` Map for O(1) lookups during the template render cycle.
