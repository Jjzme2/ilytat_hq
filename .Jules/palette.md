## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2025-02-12 - Dashboard List Widgets Keyboard Accessibility
**Learning:** Found that list widgets (Inbox, Active Projects) on the dashboard were using `<div>` and `<li>` elements with `@click` handlers, which made them inaccessible to keyboard users as they could not receive focus or be activated via Enter/Space.
**Action:** Replaced the non-semantic elements with semantic `<button>` elements, ensuring `w-full text-left block` class is used to maintain layout, and added `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary` for proper keyboard focus indication.
