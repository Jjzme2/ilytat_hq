
## 2025-06-03 - [Toggle Switch ARIA]
**Learning:** When implementing accessible UI toggles, native `<button>` tags without specific `role="switch"` can be misleading for screen-readers. Ensuring `aria-checked`, `aria-labelledby`, and `aria-describedby` are properly bound to the related UI text drastically improves the navigation context. Additionally, utilizing `focus-visible:` classes over generic `focus:` ensures focus styling is provided to keyboard users while avoiding lingering visual rings after mouse clicks.
**Action:** Always add `role="switch"` and associate text context (labelledby/describedby) to custom binary toggle controls. Default to `focus-visible:` instead of `focus:` for cleaner mouse interaction while maintaining a11y standards.
