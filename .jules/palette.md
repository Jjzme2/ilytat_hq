
## 2026-06-01 - Vue Template Compilation Errors
**Learning:** In Vue templates, particularly inside Nuxt 3, using line breaks inside inline string literals within interpolation expressions (e.g., `{{ obj.val || 'String with\nline break' }}`) causes the Vite/Vue compiler to fail with a fatal 500 error ('Unterminated string constant' or 'Unexpected token').
**Action:** Always ensure that string literals within Vue template interpolations are kept on a single line. Do not use multiline strings unless using proper template literal syntax (``), and even then, avoid them in inline fallbacks to prevent compiler crashes.
