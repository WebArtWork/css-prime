# AI usage guide for @wawjs/css-prime-themes

Context for Codex, Claude Code, Cursor and other coding agents in a project that depends on
`@wawjs/css-prime-themes`. Theme presets (aura, lara, material, nora) and typed tokens for `@wawjs/css-prime-styled`.

## Agent instructions

Copy these notes into the project's `AGENTS.md` or `CLAUDE.md`:

```md
- Import a preset by name: `import Aura from '@wawjs/css-prime-themes/aura'`, then `usePreset(Aura)` or pass it to the UI library's provider.
- Extend with `definePreset(Aura, { semantic: { primary: {...} } })`; never edit the preset object in place.
- Types: `@wawjs/css-prime-themes/types`. Token types: `@wawjs/css-prime-themes/tokens`.
- The package version follows plain semver (css-prime is not tied to a framework major).
```

## Boundaries

- A preset sets colors and component tokens only. Behavior and markup belong to the UI library.
- Tailwind users also add `@wawjs/css-prime-tailwind` so `bg-primary` and `text-surface-700` follow the preset.
