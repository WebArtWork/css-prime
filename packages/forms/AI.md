# AI usage guide for @wawjs/css-prime-forms

Context for Codex, Claude Code, Cursor and other coding agents in a project that depends on
`@wawjs/css-prime-forms`. Form validation resolvers that turn a schema into the `{ values, errors }` result a form library expects (zod, yup, joi, valibot, superstruct).

## Agent instructions

Copy these notes into the project's `AGENTS.md` or `CLAUDE.md`:

```md
- Import a resolver from its sub-path: `import { zodResolver } from '@wawjs/css-prime-forms/resolvers/zod'` (same for yup, joi, valibot, superstruct).
- The validation library is not installed by this package: add the one you use (`zod`, `yup`, ...) to the app.
- Resolvers are async by default; pass `{ sync: true }` as the third argument for a sync schema, and `{ raw: true }` to keep the unparsed values.
- The package version follows plain semver (css-prime is not tied to a framework major).
```

## Boundaries

- Errors come back as a map of arrays keyed by the dotted field path (`address.city`). Do not parse messages from the schema library by hand.
