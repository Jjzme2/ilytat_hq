## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.
## 2026-06-22 - Replace non-semantic list items with accessible buttons
**Learning:** List items using `<li>` and `<div>` with `@click` handlers break keyboard navigation. Using semantic `<button w-full text-left>` tags alongside focus styling provides keyboard accessibility and a proper focus indicator.
**Action:** Use semantic button tags for interactive list rows instead of attaching click handlers to non-semantic wrappers.

## 2026-06-22 - Correcting list item navigation semantics
**Learning:** When turning a list item into a clickable navigation target, using `<button>` breaks semantic accessibility because it implies a page action. Using `<NuxtLink>` or `<a>` ensures screen readers announce it properly as navigation.
**Action:** Use anchor tags/NuxtLinks for list items that strictly route to another page, rather than `<button @click=...>`.
