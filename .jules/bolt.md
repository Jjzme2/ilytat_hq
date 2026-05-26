## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2024-05-26 - O(N^2) Template Bottlenecks in Vue
**Learning:** Calling  inside Vue template loops generates new array references and causes O(N^2) complexity, leading to unnecessary re-renders.
**Action:** Use a `computed` property to group items into a Map (O(N)), perform O(1) lookups in the template, and provide a static empty array fallback to preserve reference stability.
## 2024-05-26 - O(N^2) Template Bottlenecks in Vue
**Learning:** Calling `.filter()` inside Vue template loops generates new array references and causes O(N^2) complexity, leading to unnecessary re-renders.
**Action:** Use a `computed` property to group items into a Map (O(N)), perform O(1) lookups in the template, and provide a static empty array fallback to preserve reference stability.
