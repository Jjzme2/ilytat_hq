## 2024-06-10 - Custom UI Toggles Accessibility
**Learning:** Custom UI toggle buttons (e.g., switches constructed with `<div>` or `<button>` elements) must include `role="switch"` and dynamically bound `aria-checked` attributes to properly communicate their state and function to screen readers.
**Action:** When creating or encountering custom toggles, ensure `role="switch"`, an appropriate `aria-label` or `aria-labelledby`, and `aria-checked` are present. Additionally, prefer `focus-visible:` over `focus:` for focus indicators to avoid lingering focus states on mouse clicks.
