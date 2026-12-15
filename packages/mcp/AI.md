# AI usage guide for @wawjs/css-prime-mcp

Context for Codex, Claude Code, Cursor and other coding agents in a project that depends on
`@wawjs/css-prime-mcp`. Model Context Protocol server toolkit that powers `@wawjs/ngx-prime-mcp` and similar servers for PrimeUI-style component documentation.

## Agent instructions

Copy these notes into the project's `AGENTS.md` or `CLAUDE.md`:

```md
- Use `runPrimeMcpServer(config)` to start a stdio server, or `createPrimeMcpServer(config)` to get the server and add tools. `config` names the framework, the base URL, the code language and a `loadComponentsData` function that returns `components.json` data.
- Tools it registers: component lookup (props, events, methods, slots, styles, tokens), guides, search and examples. `customTools` adds framework specific ones.
- It talks over stdio: print nothing else to stdout.
- The package version follows plain semver (css-prime is not tied to a framework major).
```

## Boundaries

- Needs Node 24. A UI library package supplies the data; this package holds no component docs of its own.
