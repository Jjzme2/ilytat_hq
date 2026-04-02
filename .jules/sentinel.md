## 2025-04-02 - [Fix XSS Vulnerabilities in v-html bindings]
**Vulnerability:** Found un-sanitized user inputs bound directly to Vue's `v-html` directive in `app/pages/inbox.vue` and `app/components/documents/DocumentCreator.vue`. This is a classic Cross-Site Scripting (XSS) vulnerability.
**Learning:** In Nuxt SSR environments, standard DOMPurify fails because `window` is not defined on the server. `v-html` is inherently dangerous and any dynamic data passed to it must be explicitly sanitized.
**Prevention:** Use `isomorphic-dompurify` to safely sanitize HTML on both server and client side. Create a centralized `sanitizeHtml` utility and mandate its use anytime `v-html` is necessary for rendering user-generated content or remote data.
