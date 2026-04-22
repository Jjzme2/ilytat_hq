## 2024-05-22 - [Vue Template Performance]
**Learning:** Complex helper function calls within v-for loops cause re-renders on every state change.
**Action:** Use computed properties to pre-calculate formatted values for lists.
## 2024-05-22 - [Vue Template O(N*M) Rendering]
**Learning:** Inline array filtering within nested v-for loops creates severe rendering bottlenecks and unnecessary reactivity overhead during state updates.
**Action:** Group data using computed Maps to provide O(1) lookups during rendering.
