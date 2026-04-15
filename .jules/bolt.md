## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-12 - Nested List Vue Array Filtering Bottleneck
**Learning:** In `app/pages/projects/[id].vue`, the `getSubtasks(task.id)` method was returning an inline `tasks.value.filter()` during `v-for` list rendering of subtasks. Since the `v-for` is rendered for every parent task, this meant scanning the entire array for every parent, creating an O(N*M) time complexity bottleneck.
**Action:** When filtering subsets of reactive arrays for rendering nested lists in Vue, always pre-compute mappings using a `computed` property Map. A computed Map iterates over the array only once to construct relationships, reducing lookup times during rendering to O(1) and total complexity to O(N).
