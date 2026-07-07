## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2026-02-14 - Semantic Interactive Lists
**Learning:** Using `div` or `li` elements with `@click` handlers breaks keyboard accessibility by preventing Tab focus and Enter/Space activation. Replacing them with semantic `button` elements (while using `w-full text-left` to maintain layout and `focus-visible:ring-2` for visual focus) ensures smooth navigation for keyboard and screen reader users without changing the visual design.
**Action:** Audit and refactor any custom list items acting as links or actions to use semantic interactive elements like `<button>` or `<a>` with visible focus indicators.
