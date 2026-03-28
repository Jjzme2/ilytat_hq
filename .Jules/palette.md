## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2025-05-18 - Accessible Toggle Switches
**Learning:** When building custom interactive toggle or switch elements (e.g., using a `<button>`), it's critical to include `role="switch"`, dynamic `aria-checked` bindings, and an `aria-label` to ensure screen reader accessibility. Additionally, purely visual inner elements (like sliding circles) must have `aria-hidden="true"`, and keyboard accessibility is vastly improved by replacing default `focus` with `focus-visible:ring` utilities so users clicking with a mouse don't see ugly rings, while keyboard users still get clear indicators.
**Action:** When implementing or updating custom interactive components, always check for role, state bindings, label bindings, hidden visual artifacts, and focus-visible utilities.
