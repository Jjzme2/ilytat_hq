## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.
## 2026-06-20 - Accessible Custom Toggles
**Learning:** When building custom toggles (like Dark Mode/Notifications switches), native `<button>` tags without roles are insufficient for screen readers. Using `focus:` styles on buttons can also cause focus rings to get 'stuck' after mouse clicks.
**Action:** Always add `role="switch"`, `aria-checked`, `aria-labelledby`, and `aria-describedby` to custom toggles. Use `focus-visible:` tailwind variants instead of `focus:` to avoid sticky focus rings from mouse clicks.
