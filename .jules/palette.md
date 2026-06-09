
## 2026-06-09 - [Improve list widget keyboard accessibility]
**Learning:** Interactive lists (like Inbox or Active Projects widgets) were using `<div>` or `<li>` elements with `@click` handlers. This prevents screen reader users from understanding they are interactive and prevents keyboard users from focusing and activating them.
**Action:** Replaced `<div>` and `<li>` with semantic `<button>` elements, adding `w-full text-left` to maintain the existing layout and `focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary` to provide clear focus indicators for keyboard navigation.
