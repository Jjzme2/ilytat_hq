## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2026-02-14 - Custom UI Toggles Accessibility
**Learning:** Custom UI toggles (e.g., switches for settings) need `role="switch"` and `aria-checked` states to be properly understood by screen readers, replacing generic button behaviors. Additionally, using `focus-visible:` utility classes instead of `focus:` prevents lingering focus rings after a mouse click, keeping the UI clean while maintaining full keyboard accessibility.
**Action:** Audit all custom toggles and form controls to ensure they use `role="switch"` with proper `aria-` label associations, and standardize on `focus-visible` for focus indicators.
