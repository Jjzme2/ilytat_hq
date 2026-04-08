## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2024-04-08 - Semantic Elements for Lists
**Learning:** Using `<div>` with `@click` for list items completely breaks keyboard accessibility, as focus cannot reach the items.
**Action:** Always use `<button>` for actionable list items and ensure appropriate focus rings via `focus-visible:ring-2` to allow keyboard navigation and maintain visual affordance.
