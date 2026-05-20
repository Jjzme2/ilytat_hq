## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-13 - O(N^2) Array Filtering in Template Loops
**Learning:** Using `.filter()` to derive hierarchical subtasks directly inside template loops creates an O(N^2) rendering bottleneck and instantiates new array references every render, which can lead to unnecessary child component updates.
**Action:** Always pre-compute a `Map` grouping items by their parent ID in an O(N) `computed` property, perform O(1) `.get()` lookups in the template, and provide a static empty array fallback (`[]` assigned to a variable) when no children exist to maintain stable references.
