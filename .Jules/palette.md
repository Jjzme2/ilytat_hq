## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2026-07-06 - Keyboard Accessibility for Hover-Only Actions
**Learning:** Hover-only container elements (using `opacity-0 group-hover:opacity-100`) hide their child interactive elements from keyboard users unless `focus-within:opacity-100` is applied to the container, and `focus-visible` styles are added to the buttons themselves. Icon-only buttons must also have `aria-label` attributes and their decorative SVGs should have `aria-hidden="true"`.
**Action:** Always test hover states with keyboard navigation (Tab key) and pair `group-hover:opacity-100` with `focus-within:opacity-100` on containers, or `focus-visible:opacity-100` on the actionable elements directly. Ensure all icon buttons have accessible labels.
