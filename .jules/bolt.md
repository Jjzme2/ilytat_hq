## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-05-05 - O(N^2) Task Filtering Bottleneck
**Learning:** Filtering arrays directly within Vue templates or component methods (like `tasks.filter(t => t.parentId === id)`) within a loop creates an O(N^2) operation and unstable array references that degrade rendering performance.
**Action:** Always precompute grouped relationships (e.g., using `Map<string, Item[]>` inside a `computed` property) to perform rendering operations in O(N) total time and ensure stable references.
