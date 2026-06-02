## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## $(date +%Y-%m-%d) - O(N^2) Array Iteration in Vue Templates
**Learning:** Found an $O(N^2)$ array filtering bottleneck in `app/pages/projects/[id].vue` where `tasks.value.filter()` was being called per parent task inside the template rendering cycle.
**Action:** Always pre-compute grouped associations using a reactive `Map` via a `computed` property, which resolves child lookups in $O(1)$ time. Additionally, return a static empty array reference (e.g. `const emptyTaskArray = []`) when no children are found to prevent allocating new array references on every render, avoiding unnecessary component re-renders.
