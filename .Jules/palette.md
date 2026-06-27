## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.
## 2026-06-27 - Accessible Custom UI Toggles
**Learning:** When implementing custom UI toggles, using `role="switch"`, `aria-checked` states, and `aria-labelledby`/`aria-describedby` attributes ensures screen reader compatibility. Additionally, replacing `focus:` with `focus-visible:` utility classes (e.g., `focus-visible:ring-2`) provides keyboard focus indicators without leaving lingering focus rings after mouse clicks.
**Action:** Audit all custom interactive elements (like toggles) to ensure they use correct ARIA roles/states and `focus-visible` for focus management.
