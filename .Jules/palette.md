## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2026-03-22 - Custom Switch Accessibility
**Learning:** Custom interactive toggles built with `<button>` elements require specific ARIA attributes (`role="switch"`, dynamic `aria-checked`, `aria-label`) and explicit visible focus states (`focus-visible`) for keyboard users to ensure they are fully accessible to screen readers while avoiding unwanted visual outlines for mouse users.
**Action:** When building or updating custom toggle elements, always verify these attributes are present and test keyboard navigation. Add `aria-hidden="true"` to purely visual inner elements.
