
## 2024-05-18 - Missing switch roles and labels on custom toggles
**Learning:** Custom UI toggles (like in Settings) often lack native `role="switch"` and don't properly associate with their visual labels/descriptions via ARIA, making them unclear to screen reader users. Also `focus:ring` can leave focus rings active after clicking with a mouse, whereas `focus-visible:ring` provides a much cleaner experience for mouse users while retaining keyboard accessibility.
**Action:** Ensure custom toggle buttons always receive `role="switch"`, `aria-checked` states, `aria-labelledby`/`aria-describedby` linking to their text, and use `focus-visible:` classes instead of `focus:` for keyboard outlines.
