## 2026-05-13 - [Keyboard Accessibility for List Widgets]
**Learning:** List widgets using `<div>` or `<li>` with `@click` handlers break keyboard navigation and focus. Users cannot tab to these items or press Enter to interact with them.
**Action:** Always use semantic `<button>` elements for actionable list items. Ensure you add utility classes like `w-full text-left` to maintain the original layout and add focus indicator styles (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary`) to make focus states clearly visible.
