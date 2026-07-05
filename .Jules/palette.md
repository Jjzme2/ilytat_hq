## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2026-02-16 - Accessible Switch Toggles
**Learning:** Custom UI toggles must use `role="switch"` and `aria-checked` to be understood correctly by screen readers. Furthermore, replacing generic `focus:ring` classes with `focus-visible:` classes prevents lingering, unwanted focus rings after mouse clicks while retaining proper keyboard navigation focus states.
**Action:** Always apply `role="switch"` and `focus-visible:` classes when building custom toggle elements.
