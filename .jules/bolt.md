## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-06-28 - O(N^2) Array Filtering in Template Loops
**Learning:** Calling `array.filter()` inside a template `v-for` loop creates an O(N^2) bottleneck, as it executes a full O(N) array scan for every parent item being rendered. Additionally, returning a new array from a function used in a template can trigger unnecessary child component re-renders because the array reference changes every time.
**Action:** Pre-compute grouped data into a `Map` within a single `computed` property (O(N) initialization). Then, perform O(1) map lookups in the template and always return a static fallback array (e.g., `EMPTY_ARRAY`) if no children are found to maintain stable references.
