# AI usage guide for @wawjs/css-prime-locale

Context for Codex, Claude Code, Cursor and other coding agents in a project that depends on
`@wawjs/css-prime-locale`. Locale service for component texts: `$t(key)`, `$l()` and the `Locale` / `LocaleService` objects.

## Agent instructions

Copy these notes into the project's `AGENTS.md` or `CLAUDE.md`:

```md
- Import from `@wawjs/css-prime-locale`. Set messages with `Locale` options and read them with `$t('key', ...args)`; `{0}` and `{name}` placeholders in a message are replaced from the extra arguments.
- Do not hard code UI strings in component code that uses this package: add the key to the locale options.
- The package version follows plain semver (css-prime is not tied to a framework major).
```

## Boundaries

- This is the component-text locale (labels such as "Clear"), not an app translation system. For app translations use `@wawjs/ngx-translate`, `@wawjs/react-translate` or the Vue equivalent.
