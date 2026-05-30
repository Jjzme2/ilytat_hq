## 2024-05-30 - Fix List Widgets Keyboard Accessibility
**Learning:** Using `div` or `li` elements with `@click` handlers breaks keyboard accessibility for list widgets.
**Action:** Use semantic `<button>` elements with `w-full text-left` to maintain layout and add focus indicators (`focus-visible:ring-2`) to fix keyboard navigation without breaking layout.
