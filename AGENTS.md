# css-prime contributor guidance

## Repository

- This is an npm workspace (packages in `packages/*`, the private `playground` app in `apps/`). Use npm;
  do not add pnpm or yarn lockfiles. `package-lock.json` is committed.
- Keep the project framework-neutral: it is the styling and runtime engine behind `ngx-prime`.
- Use Node 24 LTS for installs, checks, builds, and releases.

## Before submitting a change

Run:

```bash
npm run release:check
```

This runs linting, formatting, type checking, tests, the production dependency audit and the build. CI
runs the same checks. The lint globs are quoted so ESLint expands them itself and they match the same
files on Windows and Linux. Where a public API needs `any`, disable `no-explicit-any` with a reason
(`-- reason`) on that line or file; elsewhere use `unknown` and narrow it.

## Pull requests and releases (agents open them)

Follow `CONTRIBUTING.md`. The owner reviews and merges; agents never merge a pull request, never merge the
release pull request and never tag or publish by hand.

1. `git switch master && git pull`, then `git switch -c <type>/<package>-<topic>`.
2. Make the change with its tests and docs (package `README.md`). Run `npm run release:check`.
3. Write the changeset by hand as `.changeset/<package>-<topic>.md` (the interactive `npm run changeset`
   needs a terminal), one entry per changed package:

   ```md
   ---
   '@wawjs/css-prime-styled': patch
   ---

   `css()` now keeps the layer order when a theme is loaded twice.
   ```

   Semver per package: `patch` for fixes, `minor` for new features, `major` for a breaking change (ask the
   owner first). The text is the changelog entry for app and ngx-prime developers. Root-only changes (CI,
   scripts, root docs) and the playground need no changeset.
4. Commit in conventional style (`fix(styled): ...`; commitlint checks it), plain message, then push.
5. Open the pull request with `gh pr create --base master`, body per `.github/PULL_REQUEST_TEMPLATE.md`.
6. Watch CI and fix failures on the branch. The Changeset job fails when package files changed without a
   changeset. pkg.pr.new publishes preview builds (try them in ngx-prime; never commit a preview URL).
7. After the owner merges, the Release workflow opens or updates "chore(release): publish". Check its
   version bumps and `CHANGELOG.md` entries and tell the owner; merging it releases.

How a release works: `.github/workflows/release.yml` runs `changesets/action` with `scripts/release.mjs`
as the publish script. It runs `npm run build:packages`, publishes each `./packages/<name>` whose version
is not on npm yet with `npm publish --provenance` (trusted publishing over OIDC, no npm token in the
repository), in dependency order, creates the tag `<name>@<version>` and writes it to
`CHANGESETS_OUTPUT`; the action pushes the tags and creates a GitHub release per package.
`npm run release:dry-run` shows what would be published. A failed release is retried with "Run workflow"
on `master`.

## Packages and versions

- Published packages use the public `@wawjs/css-prime-*` namespace.
- Each package has its own version, written by Changesets (owner decision 2026-12-13; until then the
  stable packages were versioned together). Internal dependencies use caret ranges; a release of a
  package bumps its dependents with a patch.
- `@wawjs/css-prime-headless` is experimental (`0.x`).
- A new package's first version is published by hand by the owner (npm allows trusted publishing only on
  an existing package), then its trusted publisher is set to this repository and `release.yml`.

## Attribution and branding

- Keep css-prime / Web Art Work as the current project identity.
- Preserve required MIT attribution to PrimeTek and PrimeUIX as historical attribution.
- Do not present css-prime as affiliated with or endorsed by PrimeTek, PrimeUI, or PrimeUIX.
