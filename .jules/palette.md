## 2024-04-14 - Semantic Button Conversions
**Learning:** Replacing clickable divs and list items with semantic `<button>` tags improves keyboard focus and screen reader compatibility. Applying structural styling (`w-full text-left`) alongside focus indicators (`focus-visible:ring-2`) ensures visually identical layouts while maintaining strict a11y standards.
**Action:** Always prefer `<button>` elements over `<div>` or `<li>` with `@click` for list-based interactive elements, maintaining visual structure via Tailwind spacing utilities.
