# @wawjs/css-prime-forms

## 1.1.2

### Patch Changes

- [#3](https://github.com/WebArtWork/css-prime/pull/3) [`3468465`](https://github.com/WebArtWork/css-prime/commit/34684654bbd1d939265b2d87be0ea34164d61b47) Thanks [@CrackerakiUA](https://github.com/CrackerakiUA)! - The sources pass ESLint. Parameters that took `any` now take `unknown` where the function only passes the value on, and `T = any` defaults are `T = unknown`. Runtime behavior is unchanged.

- [#4](https://github.com/WebArtWork/css-prime/pull/4) [`f1625e9`](https://github.com/WebArtWork/css-prime/commit/f1625e9e605962c6a7c0cf3c145856c23643ab8a) Thanks [@CrackerakiUA](https://github.com/CrackerakiUA)! - The package now ships `AI.md` (notes for coding agents) and `BREAKING.md`, and its `package.json` has a `homepage`. No change to the code.

- [#1](https://github.com/WebArtWork/css-prime/pull/1) [`5bbb496`](https://github.com/WebArtWork/css-prime/commit/5bbb496061d1dd0c481bc4e18624e30a04aa238f) Thanks [@CrackerakiUA](https://github.com/CrackerakiUA)! - The package now ships its `CHANGELOG.md`, and every release links to the pull requests it contains. No change for apps.

## 1.1.1

### Patch Changes

- css-prime-mcp now uses zod 4.6.7 (fixes GHSA-mrhx-c7xc-m3w5) and registers custom tools with Zod schemas, so servers that pass `customTools` (such as `@wawjs/ngx-prime-mcp`) start again. Dependencies updated within their current major versions.

- Updated dependencies []:
    - @wawjs/css-prime-utils@1.1.1

## 1.1.0

### Patch Changes

- Updated dependencies []:
    - @wawjs/css-prime-utils@1.1.0
