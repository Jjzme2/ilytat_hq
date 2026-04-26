## 2024-05-24 - Accessibility for hover-reveal buttons missing focus states

**Learning:** Hover-reveal UI elements (like action buttons that only appear on parent hover using `opacity-0 group-hover:opacity-100`) often become completely inaccessible to keyboard users because they remain visually hidden when they receive focus.

**Action:** Whenever implementing a hover-reveal button, ensure the item also reveals on focus by adding `focus-visible:opacity-100`, or for containers hiding elements, adding `focus-within:opacity-100` so the overlay and internal buttons are visible when tabbed into. Always ensure standard `focus-visible:outline-none focus-visible:ring-2` keyboard focus styles and `aria-label`s are applied to icon-only buttons as well.
