## 2026-02-12 - Keyboard Accessibility for Hover-Reveal Actions
**Learning:** Hover-reveal UI patterns (like action buttons that only appear on parent hover) inherently fail keyboard accessibility if not addressed.
**Action:** When using `opacity-0 group-hover:opacity-100` on buttons, always add `focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2` directly to the buttons, and if they are inside a hidden overlay, add `focus-within:opacity-100` to the overlay container.
