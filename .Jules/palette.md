## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.
## 2026-06-16 - Enhance accessibility of custom toggle switches
**Learning:** Custom UI toggles (like <div> or <button> acting as switches) are inaccessible to screen readers without proper ARIA roles and state attributes. Additionally, using standard `focus:` utility classes can leave lingering focus rings after a mouse click, degrading the visual experience.
**Action:** Always use `role="switch"` and `aria-checked` on custom toggles. Use `aria-labelledby` and `aria-describedby` to link the toggle to its text labels. Replace `focus:` with `focus-visible:` (e.g., `focus-visible:ring-2`) so focus rings only appear during keyboard navigation.
