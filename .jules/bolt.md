## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-05-14 - Optimize Subtask Rendering
**Learning:** Found an O(N^2) bottleneck in Vue rendering caused by calling an array `.filter()` inline inside a template loop (e.g. `v-for`).
**Action:** Use a precomputed `Map` keyed by the relationship property (e.g. parentId) in a single `computed` property (O(N)). Also, use a static fallback empty array instead of creating empty arrays on the fly to prevent unnecessary garbage collection and child re-renders.
