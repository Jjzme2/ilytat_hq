## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2026-06-28 - Focus-Visible and ARIA roles for custom toggles
**Learning:** Adding `role="switch"` and dynamic `aria-checked` attributes to visual toggles is critical for a11y. More importantly, when implementing custom focus states, always use `focus-visible:ring-2` instead of `focus:ring-2` to ensure the focus ring only appears during keyboard navigation, avoiding lingering focus rings after mouse clicks.
**Action:** Audit all custom interactive elements (like custom toggle switches or radio replacements) to ensure they have the proper ARIA roles and use `focus-visible` utility classes.
