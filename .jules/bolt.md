## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-12 - O(N^2) Vue Rendering in Tasks Loop
**Learning:** Calling an `O(N)` `.filter()` method like `getSubtasks(task.id)` inside a `v-for` loop on an array of `N` items creates an `O(N^2)` rendering bottleneck, especially when the getter is used multiple times (`v-if="getSubtasks(id).length > 0"` and then `v-for="sub in getSubtasks(id)"`).
**Action:** Replace `O(N)` loop filtering with a `computed` Map that groups items by parent ID in `O(N)` total time, allowing `O(1)` lookups inside the template loop.
