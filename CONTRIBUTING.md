# Contributing

## Local setup

1. Fork and clone the repository.
2. Install the dependencies (Node.js 24):

   ```shell
   npm install
   ```

## Scripts

Run them from the repository root.

- `npm run release:check`: lint, format, types, tests, the production dependency audit and the build. CI
  runs all of it except lint, which still fails on the sources (on Windows its globs match nothing).
- `npm run build:packages`: build every package.
- `npm run playground:dev`: the playground app.
- `npm run changeset`: add a changeset interactively.
- `npm run release:dry-run`: show what a release would publish (builds first; add `-- --skip-build` to
  use the last build).

## From pull request to release

Every change reaches npm the same way. Apps and ngx-prime then find each change in the package's
`CHANGELOG.md` and in its GitHub release, with a link to the pull request that made it.

1. **Branch** from `master` (`fix/<package>-<topic>`, `feat/<package>-<topic>`).
2. **Change and test.** `npm run release:check`. Check the change in ngx-prime with the preview build
   (step 5) when it affects styles or themes.
3. **Add a changeset:** `npm run changeset`, pick the packages and the bump, write the summary (see below),
   and commit the file in `.changeset/` with the change. A pull request that touches package files but
   releases nothing gets `npx changeset --empty`. `README.md` ships inside each package, so a change to it
   releases a patch.
4. **Open the pull request** against `master` and fill in the template: what changes, packages, migration,
   testing. The title is a conventional commit (`fix(styled): ...`).
5. **CI** runs the checks of `npm run release:check` (lint not yet), checks that a changeset is there and shows it in the run summary.
   pkg.pr.new publishes preview packages ngx-prime or an app can install before the release.
6. **Review and merge** (squash). The changesets wait on `master`.
7. **Release pull request.** The Release workflow opens or updates "chore(release): publish". It bumps the
   versions and writes each package's `CHANGELOG.md`, every entry with its pull request link and author.
8. **Release.** Merging the release pull request publishes the packages to npm (trusted publishing, with
   provenance), tags them (`@wawjs/css-prime-styled@1.2.0`) and creates a GitHub release per package.

### Writing the summary

The summary is the changelog entry developers read:

- Say what changes for them in one or two sentences: `` `css()` now keeps the layer order when a theme is
  loaded twice. ``
- Name functions, tokens and options in backticks, and say what they must do, if anything.
- Leave out internal details unless they matter to users of the package.

The changelog adds the pull request link and the author by itself.

## Versions

Each package has its own semver version: `patch` for fixes, `minor` for features, `major` for breaking
changes. `@wawjs/css-prime-headless` is experimental (`0.x`). Packages that use each other depend on caret
ranges; a release of a package bumps the packages that depend on it with a patch. The private
`playground` app is not versioned. npm versions are immutable: a published version is never reused.

## Publishing

Only the release pull request publishes (`scripts/release.mjs`, run by `.github/workflows/release.yml`).
It publishes each `./packages/<name>` in dependency order; the package's `files` list decides what ships.
The `./` prefix matters: without it npm reads the path as a GitHub shorthand.

If a release fails after the merge (for example npm was down), run the Release workflow again with
"Run workflow" on `master`: it only runs by itself when `.changeset/` changes.

A new package's first version is published by hand by the owner (npm only allows trusted publishing on a
package that exists). Its trusted publisher is then set to this repository and `release.yml`.
