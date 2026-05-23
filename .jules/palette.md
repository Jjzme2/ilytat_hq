
## 2026-05-23 - Improve Toggle Switches Accessibility
**Learning:** Found that custom toggle switches built with `<button>` often lack proper screen reader attributes and focus management. Using `role="switch"`, `aria-checked`, and associating labels via `aria-labelledby` makes them accessible, while swapping `focus:` to `focus-visible:` prevents lingering focus rings after a mouse click, improving UX for mouse users without compromising keyboard navigation.
**Action:** Always ensure custom switches include ARIA attributes and prefer `focus-visible:` for focus indicators.
