
## 2026-06-04 - Custom UI Switch Toggles Accessibility
**Learning:** Custom UI toggles (like those mimicking native checkboxes/switches) are completely opaque to screen readers by default. Relying on visual clues or mouse clicks leaves keyboard and screen reader users behind. Also, using `focus:ring-2` creates lingering focus rings after a user clicks with a mouse, degrading visual polish.
**Action:** Always add `role="switch"`, dynamic `aria-checked` states, and link labels/descriptions via `aria-labelledby` and `aria-describedby` to the underlying `<button>`. Replace `focus:` classes with `focus-visible:` so focus indicators only show during keyboard navigation, ensuring an accessible yet visually clean experience.
