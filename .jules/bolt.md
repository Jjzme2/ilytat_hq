## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.
## 2026-05-13 - O(N^2) Array Filtering in Vue Templates
**Learning:** Filtering arrays directly within Vue template loops or using methods that  over the entire array for each child element (e.g., getting subtasks by parent ID) creates an O(N^2) rendering bottleneck and forces Vue to evaluate and track new array references constantly.
**Action:** Pre-compute a  grouping items by their parent/key in a single  property (O(N)), and perform O(1) lookups in the template. Use a static  fallback to avoid instantiating empty arrays on every render.
## 2026-05-13 - O(N^2) Array Filtering in Vue Templates
**Learning:** Filtering arrays directly within Vue template loops or using methods that `.filter()` over the entire array for each child element (e.g., getting subtasks by parent ID) creates an O(N^2) rendering bottleneck and forces Vue to evaluate and track new array references constantly.
**Action:** Pre-compute a `Map` grouping items by their parent/key in a single `computed` property (O(N)), and perform O(1) lookups in the template. Use a static fallback array to avoid instantiating empty arrays on every render.
