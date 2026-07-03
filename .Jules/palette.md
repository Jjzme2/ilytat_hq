## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2026-02-14 - Custom UI Toggle Accessibility
**Learning:** When building custom toggle switches (like in preferences/settings), it's critical to add `role="switch"` and bind `:aria-checked` state, along with associating titles and descriptions via `aria-labelledby` and `aria-describedby`. Furthermore, using `focus-visible:ring-2` instead of just `focus:ring-2` prevents the confusing behavior of a focus ring persisting after a mouse click.
**Action:** Always include complete ARIA states and use `focus-visible:` for custom interactive elements to ensure both keyboard navigation and mouse interactions are graceful.
