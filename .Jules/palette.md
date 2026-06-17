## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2026-06-17 - Accessible Custom Toggles
**Learning:** Custom UI toggles (like div/button based switches) require explicit ARIA attributes (`role="switch"`, `aria-checked`) and clear associations with their labels and descriptions (`aria-labelledby`, `aria-describedby`) to be properly understood by screen readers. Furthermore, using `focus-visible:ring` instead of `focus:ring` ensures that mouse users don't see lingering focus rings after clicking, while preserving keyboard accessibility.
**Action:** Audit and update all custom toggle switches to include these accessibility attributes and focus-visible utility classes.
