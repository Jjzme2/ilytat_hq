## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.
## 2024-04-16 - Avoid List Items and Divs with @click
**Learning:** Using `<div>` or `<li>` elements with `@click` directives without keyboard focus handling breaks accessibility as they cannot be reached via standard tab navigation.
**Action:** Always ensure interactive elements use natively focusable tags like `<button>`. Remember to apply `w-full text-left` to maintain layout if they were block-level divs, and add clear visual focus indicators like `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary`.
