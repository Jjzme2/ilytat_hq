## 2025-06-05 - Custom UI Toggle Accessibility
**Learning:** Custom toggle buttons in the application (like in Settings) are built with generic `<button>` elements missing semantic roles and state. They also use `focus:` which leaves lingering rings after mouse clicks.
**Action:** When implementing custom UI toggles, ensure they include `role="switch"`, `aria-checked` states, and `aria-labelledby`/`aria-describedby` attributes for accessibility. Use `focus-visible:` utility classes (e.g., `focus-visible:ring-2`) rather than `focus:` to avoid lingering focus rings from mouse clicks.
