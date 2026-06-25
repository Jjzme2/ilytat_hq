
## 2026-06-25 - Accessible Custom Toggles
**Learning:** When building custom toggle switches in Vue/Tailwind, using `role="switch"` paired with `aria-checked` is essential for screen readers to announce the state correctly. Also, it's better to use `focus-visible:ring-*` instead of `focus:ring-*` for the focus indicator so it doesn't leave lingering focus rings after a user clicks the toggle with a mouse.
**Action:** Always apply `role="switch"`, `:aria-checked`, `aria-label`, and `focus-visible` to custom toggle button implementations.
