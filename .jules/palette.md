## 2025-02-28 - Add Focus Visible Styles to Header Toggle Button
**Learning:** Even if an element has an icon, text, and title, keyboard accessibility requires a visible focus state for users navigating via Tab. Adding `focus-visible:ring-2` ensures the focus is clearly visible while hiding it for mouse users.
**Action:** Always check if a custom interactive element like a button has a visual focus indicator or if it needs to be explicitly added via tailwind utility classes.
