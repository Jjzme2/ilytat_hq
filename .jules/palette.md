## 2025-05-16 - Add ARIA Label to Utility Buttons
**Learning:** Utility action buttons, even if they have text (like "Quick Action"), benefit from detailed `aria-label`s when their specific context (like opening a command palette) isn't explicitly clear from the text alone for screen reader users.
**Action:** Always verify if utility buttons need an `aria-label` to provide more context to screen readers, especially when they launch modals, palettes, or other complex UI interactions.
