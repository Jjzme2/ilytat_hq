## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2026-03-24 - Global Layout Navigation Accessibility
**Learning:** Core global navigation components (`app/layouts/default.vue`) lacked explicit `aria-label`s and `focus-visible` indicators. Inner functional elements like SVG icons and redundant decorative text like `<kbd>` shortcuts were not hidden with `aria-hidden="true"`, causing duplicate screen reader noise and making it difficult for keyboard users to see their active focus.
**Action:** Audit core global layouts and interactive components to ensure all icon-only buttons have descriptive `aria-label`s, decorative elements are explicitly hidden from screen readers, and that interactive components use explicit `focus-visible:ring-2` styles for clear keyboard navigation cues.
