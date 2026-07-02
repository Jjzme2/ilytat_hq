## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2026-07-02 - Custom Toggle Accessibility
**Learning:** When implementing custom UI toggles using Tailwind, using `focus-visible:` utility classes instead of `focus:` ensures a clear focus ring for keyboard navigation while preventing lingering, visually noisy focus indicators after mouse clicks. Additionally, explicitly defining `role="switch"`, `aria-checked`, `aria-labelledby`, and `aria-describedby` makes these elements fully accessible to screen readers.
**Action:** Audit all custom interactive elements (toggles, custom checkboxes, and styled radio buttons) for proper ARIA roles and use `focus-visible:` by default.
