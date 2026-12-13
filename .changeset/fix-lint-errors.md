---
'@wawjs/css-prime-forms': patch
'@wawjs/css-prime-headless': patch
'@wawjs/css-prime-locale': patch
'@wawjs/css-prime-styled': patch
'@wawjs/css-prime-utils': patch
---

The sources pass ESLint. Parameters that took `any` now take `unknown` where the function only passes the value on, and `T = any` defaults are `T = unknown`. Runtime behavior is unchanged.
