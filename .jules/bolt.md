## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2024-05-10 - O(N^2) Bottleneck in Vue Computed Templates
**Learning:** Found a common anti-pattern where an array was filtered using  directly inside a `v-for` mapping inside a template through a helper function, causing an O(N^2) evaluation on every render cycle and returning new array references each time.
**Action:** Always pre-compute hierarchies using a `Map` within a single `computed` property (reducing time complexity to O(N)) and look up children via Map in O(1) time. Provide a stable, static empty array fallback for nodes without children to avoid unnecessary child component re-renders.

## 2024-05-10 - O(N^2) Bottleneck in Vue Computed Templates
**Learning:** Found a common anti-pattern where an array was filtered using .filter directly inside a v-for mapping inside a template through a helper function, causing an O(N^2) evaluation on every render cycle and returning new array references each time.
**Action:** Always pre-compute hierarchies using a Map within a single computed property (reducing time complexity to O(N)) and look up children via Map in O(1) time. Provide a stable, static empty array fallback for nodes without children to avoid unnecessary child component re-renders.
