# AI usage guide for @wawjs/css-prime-tailwind

Context for Codex, Claude Code, Cursor and other coding agents in a project that depends on
`@wawjs/css-prime-tailwind`. Tailwind CSS 4 theme: `primary-*` and `surface-*` colors that follow the active css-prime preset and dark mode, plus animation and enter/leave utilities.

## Agent instructions

Copy these notes into the project's `AGENTS.md` or `CLAUDE.md`:

```md
- In the app CSS: `@import 'tailwindcss'; @import '@wawjs/css-prime-tailwind';`. Tailwind `^4.0.0` is a peer dependency; Tailwind 3 is not supported.
- Use `bg-primary`, `text-surface-700 dark:text-surface-0`, `animate-fadein`, `animate-duration-300` and the enter/leave utilities.
- Dark mode follows the selector set in `@wawjs/css-prime-styled` (`darkModeSelector`); keep both the same.
- The package version follows plain semver (css-prime is not tied to a framework major).
```

## Boundaries

- This package is CSS only, there is no JavaScript to import.
- The colors need a preset applied at runtime; without it the CSS variables are empty.
