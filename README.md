# css-prime

**css-prime** is an independent, MIT-licensed continuation of the archived [PrimeUIX](https://github.com/primefaces/primeuix) codebase, maintained by [Web Art Work](https://github.com/WebArtWork).

## Why this exists

PrimeUIX was the shared, framework-neutral foundation underneath PrimeNG, PrimeVue and PrimeReact. Its final open-source state was released under the MIT license before the upstream repository was archived and development moved elsewhere.

css-prime continues that final MIT-licensed foundation as open source, so it can keep serving as the framework-neutral styling/runtime engine behind [`ngx-prime`](https://github.com/WebArtWork/ngx-prime), and potentially future Vue and React integrations.

See [ROADMAP.md](./ROADMAP.md) for the current state of the project and what's planned.

## Packages

- `@wawjs/css-prime-forms`
- `@wawjs/css-prime-headless` (experimental, `0.1.0`)
- `@wawjs/css-prime-locale`
- `@wawjs/css-prime-mcp`
- `@wawjs/css-prime-motion`
- `@wawjs/css-prime-styled`
- `@wawjs/css-prime-styles`
- `@wawjs/css-prime-tailwind`
- `@wawjs/css-prime-themes`
- `@wawjs/css-prime-utils`

## Installation

Install only the packages your integration needs. For example:

```bash
npm install @wawjs/css-prime-styled @wawjs/css-prime-styles @wawjs/css-prime-themes @wawjs/css-prime-utils
```

Each package has its own version; the `headless` package is experimental (`0.x`). Every change
ships through a pull request with a changeset, and merging the "chore(release): publish" pull request
publishes to npm with provenance (see [CONTRIBUTING.md](./CONTRIBUTING.md)). See [NOTICE.md](./NOTICE.md) for the PrimeUIX `0.7.0`
compatibility baseline.

## Attribution

css-prime is derived from the MIT-licensed PrimeUIX codebase. Original work is attributed to PrimeTek Informatics and the PrimeUIX contributors. See [NOTICE.md](./NOTICE.md) and [LICENSE](./LICENSE) for details.

css-prime is not affiliated with, sponsored by, or endorsed by PrimeTek Informatics, PrimeUI, or PrimeUIX.

## License

MIT, see [LICENSE](./LICENSE).
