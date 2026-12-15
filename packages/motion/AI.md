# AI usage guide for @wawjs/css-prime-motion

Context for Codex, Claude Code, Cursor and other coding agents in a project that depends on
`@wawjs/css-prime-motion`. Enter and leave animation helper: `createMotion(element, options)` runs CSS animations and transitions in phases.

## Agent instructions

Copy these notes into the project's `AGENTS.md` or `CLAUDE.md`:

```md
- Import from `@wawjs/css-prime-motion`. `createMotion` returns an instance with enter and leave; pass class names and hooks in `MotionOptions`.
- It reads durations from computed CSS, so the classes must exist before it runs. `safe: true` (the default) skips motion when the user prefers reduced motion; keep it on.
- The package version follows plain semver (css-prime is not tied to a framework major).
```

## Boundaries

- It needs a real DOM element. Call it in the browser, never during server rendering.
- Remove listeners and classes through the returned instance, not by hand.
