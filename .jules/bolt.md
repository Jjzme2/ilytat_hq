## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-06-19 - O(N^2) Bottleneck in Vue Template Loops
**Learning:** Using `.filter()` within a template method or computed loop (like `getSubtasks` called for each task) to render a tree from a flat array creates an O(N^2) bottleneck, and returning a dynamic `[]` creates unnecessary re-renders.
**Action:** Use a single `computed` property to pre-group items by `parentId` into a Map (O(N)), enabling O(1) lookups in the template, and fallback to a static `emptySubtasks: Task[] = []` to preserve referential equality and prevent re-renders.
