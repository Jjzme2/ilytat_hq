## PALETTE'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2026-02-13 - Accessible Login Forms
**Learning:** Adding explicit `for`/`id` associations and `aria-describedby` for error messages ensures screen reader users can navigate login forms confidently. The `aria-pressed` state on password toggles provides critical context often missed in visual-only implementations.
**Action:** Audit all form inputs for label association and ensure dynamic error messages are announced via `aria-live`.

## 2026-04-11 - Accessible Hover-Reveal Patterns
**Learning:** Implementing hover-reveal overlay buttons with Tailwind (`opacity-0 group-hover:opacity-100`) hides interactive elements from keyboard-only users navigating via Tab. Furthermore, if a container hides elements on hover, the container must use `focus-within:opacity-100` so the overlay appears when an internal button receives focus. Icon-only buttons must always include an `aria-label`, even if they have a `title`, as screen reader support for `title` varies.
**Action:** When using `opacity-0 group-hover:opacity-100`, strictly pair it with `focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2`. If multiple buttons exist in a hover overlay container, ensure the container has `focus-within:opacity-100`.
