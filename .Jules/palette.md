## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.
## 2026-02-14 - Custom UI Toggle Accessibility
**Learning:** Custom UI toggles (like Dark Mode switches) require `role="switch"` and `aria-checked` states to be semantically understood by screen readers. Using `focus-visible:` instead of `focus:` is critical for these elements to prevent lingering focus rings after mouse clicks while maintaining keyboard accessibility.
**Action:** Audit all custom interactive elements to ensure they have appropriate ARIA roles and use `focus-visible` for focus indicators.
