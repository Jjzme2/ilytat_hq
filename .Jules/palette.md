## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2026-02-14 - Accessible UI Toggles & Buttons
**Learning:** Toggles require explicit `role="switch"`, `aria-checked`, and `aria-labelledby` states. By using `focus-visible:` instead of `focus:` classes, keyboard accessibility is preserved while preventing lingering visual focus rings on mouse clicks. Icon-only buttons also require `aria-label` with the decorative icon set to `aria-hidden="true"`.
**Action:** Audit toggles and icon-only buttons to ensure they have the correct roles, ARIA attributes, and rely on `focus-visible` for focus states.
