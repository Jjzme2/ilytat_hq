## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-05-23 - O(N²) Array Filters in Vue Templates
**Learning:** Found a common anti-pattern where a `computed` property or method performs an `O(N)` `.filter()` operation, and it is called from inside a `v-for` loop rendering `N` items (making it `O(N²)`). In Vue, this not only creates a performance bottleneck during rendering but also generates new array references on every render, potentially causing unnecessary child component re-renders.
**Action:** Always replace O(N) filtering inside templates with a `computed` property that pre-computes an `O(1)` Map grouping items by the relevant key (e.g., `parentTaskId`), and return the Map lookup result.
