## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.
## 2024-05-15 - Hover-Reveal Accessibility Pattern
**Learning:** Found a recurring pattern in the project UI where secondary actions (like delete, add subtask) are hidden via `opacity-0 group-hover:opacity-100` classes to reduce visual clutter. While this works for mouse users, it completely breaks keyboard accessibility because the buttons remain invisible (opacity 0) when focused via Tab key.
**Action:** When creating or fixing hover-reveal actions, always pair `group-hover:opacity-100` with `focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2` to ensure they become visible and clearly outlined when a keyboard user navigates to them. Also, if they are icon-only buttons, they must have an `aria-label` instead of just a `title` attribute for screen reader users.
