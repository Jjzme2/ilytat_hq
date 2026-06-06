## 2024-06-06 - Custom UI Toggle Accessibility
**Learning:** Custom UI toggles (like Dark Mode and Notifications) created using `<button>` elements require `role="switch"`, `aria-checked` states, and associated `aria-labelledby` / `aria-describedby` attributes to be accessible to screen readers. Also, `focus:` pseudo-classes can cause focus rings to linger after mouse clicks, so `focus-visible:` should be used instead.
**Action:** Always ensure custom toggles have the proper role, ARIA states, and use `focus-visible:` instead of `focus:` for focus states.
