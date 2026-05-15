## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-12 - O(N^2) Array Filtering inside Vue Template Loops
**Learning:** Filtering arrays inline within a Vue template loop using  generates a new array reference every render cycle and creates an O(N^2) bottleneck. This causes unnecessary reactivity updates and child component re-renders.
**Action:** Use an O(N) pre-computed `Map` within a `computed()` property to group items (e.g., by `parentId`), return a static empty array as a fallback to avoid allocating new objects during O(1) lookups in the template.

## 2026-02-12 - O(N^2) Array Filtering inside Vue Template Loops
**Learning:** Filtering arrays inline within a Vue template loop using `.filter()` generates a new array reference every render cycle and creates an O(N^2) bottleneck. This causes unnecessary reactivity updates and child component re-renders.
**Action:** Use an O(N) pre-computed `Map` within a `computed()` property to group items (e.g., by `parentId`), and return a static empty array as a fallback to avoid allocating new objects during O(1) lookups in the template.
