## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-05-19 - [O(N²) Array Filter in Vue Templates]
**Learning:** In Vue, calling an array `.filter()` inline inside a template `v-for` loop (or returning a new filtered array dynamically based on component data without memoization keys) can create an O(N²) bottleneck when the dataset grows, while also instantiating new array references on every render, which triggers unnecessary child re-renders.
**Action:** Group data in a single `computed` Map pass (O(N)), and use O(1) lookups in the template. Return static empty arrays (`const emptyArray = []`) as fallbacks to ensure reference stability when no children exist.
