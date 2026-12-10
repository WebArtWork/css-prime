# @wawjs/css-prime-tailwind

Tailwind CSS 4 theme for css-prime and ngx-prime. It adds the `primary-*` and `surface-*` colors that
follow the active css-prime preset (and its dark mode), plus animation, delay, duration and
enter/leave utilities used by ngx-prime components such as AnimateOnScroll and StyleClass.

## Install

```bash
npm install @wawjs/css-prime-tailwind tailwindcss
```

In the CSS file that imports Tailwind:

```css
@import 'tailwindcss';
@import '@wawjs/css-prime-tailwind';
```

Classes such as `bg-primary`, `text-surface-700 dark:text-surface-0` and `animate-fadein` then work
with every preset.

Based on `tailwindcss-primeui` (MIT); see `LICENSE`.
