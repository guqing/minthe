# Releasing Minthe

Releases are manual GitHub Actions deployments from `main`. The workflow is
`.github/workflows/release.yml`.

## One-time setup

1. Create a GitHub environment named `npm-release`.
2. Add an `NPM_TOKEN` secret to that environment. Use an npm granular access
token with publish access for the `minthe-ui` organization. The token must be
usable by CI with the organization's two-factor policy.
3. Keep the environment protected if a human approval is required before an
actual publish.

The workflow uses `pnpm publish`, so the package `publishConfig.exports` mapping
is applied during packaging.

## Alpha release

1. Update the three package versions to the same prerelease version, such as
   `0.0.1-alpha.1`.
2. Run the regular CI locally and commit the version change to `main`.
3. Open **Actions → Release → Run workflow** on `main`.
4. Keep `dry_run` enabled first and select the matching prerelease tag.
5. Inspect the workflow output. It runs type-check, Oxlint, tests, docs and
   registry builds, consumer build, version checks, and tarball checks.
6. Run the workflow again with `dry_run` disabled to publish in dependency order.

The alpha packages are published with the `alpha` dist-tag:

```bash
pnpm add @minthe-ui/ui@alpha
```

## Stable release

Use a stable package version without a prerelease suffix and select the
`latest` dist-tag. The workflow refuses to publish a prerelease version with
`latest`, and refuses to publish an alpha or beta version with the wrong
prerelease tag.

## Package order

The workflow publishes these packages in order:

1. `@minthe-ui/eslint-plugin`
2. `@minthe-ui/theme`
3. `@minthe-ui/ui`
