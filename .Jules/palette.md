## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.
## 2026-02-15 - Custom Toggle Controls
**Learning:** When using generic elements (like buttons) as toggles, applying `role="switch"`, tracking the state with `aria-checked`, and binding descriptive labels with `aria-labelledby` and `aria-describedby` ensures screen readers properly understand the component's purpose and state. Additionally, `focus-visible:` should be used instead of `focus:` to avoid sticky focus rings on mouse clicks.
**Action:** Audit all custom toggles and switches to ensure they implement `role="switch"`, manage `aria-checked`, map labels via `aria-labelledby`/ `aria-describedby`, and use `focus-visible` utility classes.
