## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2026-02-13 - Accessible Custom Switches
**Learning:** When building custom interactive toggle or switch elements (e.g., using a `<button>`), they must include `role="switch"`, dynamic `aria-checked` bindings, and an `aria-label` to ensure screen reader accessibility. Including visible focus states (`focus-visible:ring-2`) is required for keyboard users, and purely visual inner elements (like sliding circles) must be hidden with `aria-hidden="true"`.
**Action:** Audit custom switch components throughout the app to ensure `role="switch"`, `aria-checked`, `aria-label`, `focus-visible`, and `aria-hidden="true"` are implemented properly.
