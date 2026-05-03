## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-05-03 - Prevent O(N^2) bottlenecks in template filtering
**Learning:** Using `.filter()` inside a Vue template (e.g., in a helper function like `getSubtasks`) causes an O(N^2) bottleneck when iterating over an array. Furthermore, it creates a new array reference every render, potentially causing unnecessary child component re-renders.
**Action:** Replace template filtering with a computed property that groups items by parentId into a `Map` in an O(N) pass, then use the Map for O(1) lookups.
