# AI usage guide for @wawjs/css-prime-styled

Context for Codex, Claude Code, Cursor and other coding agents in a project that depends on
`@wawjs/css-prime-styled`. The theme engine: presets, design tokens to CSS variables, the style sheet and the theme service.

## Agent instructions

Copy these notes into the project's `AGENTS.md` or `CLAUDE.md`:

```md
- Import from `@wawjs/css-prime-styled`. Build a theme with `definePreset(base, overrides)`, apply it with `usePreset` or `useTheme`, and change colors at runtime with `updatePrimaryPalette` and `updateSurfacePalette`.
- `ThemeOptions` has `prefix` (default `p`), `darkModeSelector` (default `system`) and `cssLayer`. Keep the prefix the same in the preset, the styles and the app, or variables will not match.
- Tokens become CSS variables (`--p-primary-500`). Read one with `$dt('primary.500')` (it returns `name`, `variable` and `value`) instead of hard coding the name.
- The package version follows plain semver (css-prime is not tied to a framework major).
```

## Boundaries

- Ready presets live in `@wawjs/css-prime-themes`; component CSS lives in `@wawjs/css-prime-styles`.
- Applying a theme writes style tags to `document.head`: do it in the browser or through the framework's SSR hook, not at module load.
