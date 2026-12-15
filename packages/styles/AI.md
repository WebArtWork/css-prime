# AI usage guide for @wawjs/css-prime-styles

Context for Codex, Claude Code, Cursor and other coding agents in a project that depends on
`@wawjs/css-prime-styles`. CSS text of every component, one sub-path per component (`button`, `select`, `datatable`, ...). Framework adapters such as `@wawjs/ngx-prime` load them.

## Agent instructions

Copy these notes into the project's `AGENTS.md` or `CLAUDE.md`:

```md
- Import one component: `import { style } from '@wawjs/css-prime-styles/button'`, or all as namespaces from the root (`ButtonStyle`).
- The CSS uses `dt()` design tokens, so it needs a preset from `@wawjs/css-prime-themes` applied through `@wawjs/css-prime-styled`.
- Class names start with the `p-` prefix. Do not rename them: the Angular, React and Vue UI libraries select on them.
- The package version follows plain semver (css-prime is not tied to a framework major).
```

## Boundaries

- Add a new component style as `src/<name>/index.ts` and export it from the root `index.ts`.
- Visual changes here reach every UI library at once; try them in a demo app before the pull request.
