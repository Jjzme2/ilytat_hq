## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2026-02-14 - Keyboard accessibility for hover-only buttons
**Learning:** Icon-only buttons that are designed to appear only on hover (e.g., using `opacity-0 group-hover:opacity-100`) are invisible to keyboard users navigating via Tab, as they do not trigger the hover state. They also lack context without visible text.
**Action:** When implementing hover-reveal buttons, always include `focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2` to ensure they become visible and clearly outlined upon receiving keyboard focus. Furthermore, always provide an `aria-label` or visually hidden text to communicate the button's purpose to screen readers.
