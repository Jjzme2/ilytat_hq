## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-05-16 - O(N^2) Array Filtering inside computed
**Learning:** Filtering arrays directly within Vue templates or simple computed properties based on a per-item key (like parent ID) can cause O(N^2) bottlenecks and unexpected child re-renders. We found `getSubtasks` doing `tasks.value.filter(t => t.parentTaskId === parentId)`.
**Action:** Pre-compute a `Map` in a single computed property to group items by parent ID (O(N)), enabling O(1) lookups in the template.
