## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2025-02-18 - Global Header Navigation Accessibility
**Learning:** Found multiple icon-only interactive elements lacking `aria-label`s and proper `focus-visible` styling in the global `app/layouts/default.vue` header component, which significantly degrades keyboard navigation and screen reader usability in this app's core layout.
**Action:** Always ensure that structural layout components include `aria-label`s for icon-only actions and `focus-visible:ring-2` with an appropriate ring color utility (e.g. `focus-visible:ring-accent-primary`) for clear keyboard focus indicators. Ensure SVG icons are hidden from screen readers using `aria-hidden="true"`.
