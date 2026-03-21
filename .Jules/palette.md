## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2026-02-13 - Custom Switch Elements
**Learning:** Custom toggle buttons built with generic tags (like `<button>`) often miss critical screen reader context without proper ARIA roles. They act as "switches", meaning they require `role="switch"` and an `aria-checked` state representing the current value. `aria-hidden` is critical on decorative inner knob elements to prevent duplicate or confusing announcements.
**Action:** Always provide `role="switch"`, `aria-checked`, and `aria-label` for custom switch inputs, and hide internal visual indicators with `aria-hidden="true"`. Use `focus-visible` instead of `focus` to ensure mouse clicks do not trigger focus rings, while keeping keyboard focus styles.
