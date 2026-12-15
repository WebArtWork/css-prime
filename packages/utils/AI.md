# AI usage guide for @wawjs/css-prime-utils

Context for Codex, Claude Code, Cursor and other coding agents in a project that depends on
`@wawjs/css-prime-utils`. Framework-neutral helpers (DOM, class names, objects, ids, z-index, event bus). It depends on nothing of ours.

## Agent instructions

Copy these notes into the project's `AGENTS.md` or `CLAUDE.md`:

```md
- Import from `@wawjs/css-prime-utils`. Sub-paths exist for the groups: `/classnames`, `/dom`, `/eventbus`, `/mergeprops`, `/object`, `/uuid`, `/zindex`.
- Use `classNames`, `mergeProps`, `isEmpty`/`isNotEmpty`, `resolveFieldData`, `uuid` and the DOM helpers instead of writing new copies.
- DOM helpers touch `document` and `window` only when called, so guard calls with an SSR check in server code.
- The package version follows plain semver (css-prime is not tied to a framework major).
```

## Boundaries

- This is the lowest layer: every other css-prime package imports it, and it imports none of them.
- Do not add framework code (Angular, React, Vue) here.
