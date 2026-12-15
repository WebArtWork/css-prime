# AI usage guide for @wawjs/css-prime-headless

Context for Codex, Claude Code, Cursor and other coding agents in a project that depends on
`@wawjs/css-prime-headless`. Experimental headless logic (state and keyboard behavior without markup). It is 0.x: the API can change in a minor release.

## Agent instructions

Copy these notes into the project's `AGENTS.md` or `CLAUDE.md`:

```md
- Import from `@wawjs/css-prime-headless`. `createListbox` defines the listbox state machine (options, selection mode, focus); a framework adapter renders it.
- Pin the exact version in apps while it is 0.x, and read the changeset text of each release before upgrading.
- The package version follows plain semver (css-prime is not tied to a framework major).
```

## Boundaries

- It has no markup and no CSS. Styling comes from `@wawjs/css-prime-styles`.
- Build new headless components with `defineComponent` from `core`; keep state in `defineState` and events in `defineEmits`.
