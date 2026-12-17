# Release runbook

Releases are cut locally with [Cocogitto](https://cocogitto.io) (`cog`, latest 7.0.0) and published automatically by `.github/workflows/release.yml` when a `vX.Y.Z` tag is pushed.

## Flow

```text
main (CI + Cog check green)
  → cog bump --auto            (local: package.json version + CHANGELOG section + tag vX.Y.Z)
  → git push origin main vX.Y.Z
  → release.yml on tag push    (gates → VS Code Marketplace → GitHub Release with Cog notes + .vsix → Open VSX)
```

## Prerequisites (maintainer, one-time)

- Cocogitto: `mise x cocogitto@latest -- cog --version` (7.0.0 at time of writing)
- VS Code Marketplace publisher `lenghakhok` exists (create it at <https://marketplace.visualstudio.com/manage/publishers/> — the ID is permanent and must match `publisher` in `package.json`). Publishing uses **Trusted Publishing (OIDC)**, not a stored PAT (global Azure DevOps PATs were retired 2026-12-01): on the publisher page, open **Trusted Publishing → Create** and add a policy with repository owner `Lenghak` (the GitHub login, not the registry namespace), repository `charmed.ico`, workflow `release.yml`, and no environment. The workflow requests an OIDC token (`id-token: write`) and publishes with HaaLeo's `trustedPublishing` — no marketplace secret is stored in this repo.
- Open VSX namespace `lenghakhok` exists at <https://open-vsx.org/namespace/lenghakhok> (sign in with GitHub and claim the namespace), with an access token stored as the repository secret **`OPEN_VSX_TOKEN`**:

```sh
gh secret set OPEN_VSX_TOKEN   # Settings → Secrets and variables → Actions works too
```

The extension version in `package.json` is the single source of truth for the marketplace listing (`lenghakhok.charmedico`). Never bump it by hand — `cog bump` does it via the `npm pkg set` hook in `cog.toml` (Bun has no `pkg` command; locally the hook runs through mise Node 24).

## Cut a release

1. Make sure `main` is green in CI (lint, format check, typecheck, duplicates, build, generate, architecture, pack checks, tests, Cog check) and the working tree is clean. Commit any work-in-progress first — `cog bump --skip-untracked` **commits every dirty file** caught in the bump commit, so only use that flag when you have deliberately excluded WIP. Before bumping, regenerate the preview webps (`bun run preview && bun scripts/previewSplit.ts`) and commit any changed `assets/*.webp` via PR — the release workflow regenerates them and fails the release before publishing if they differ from the committed sheets.
2. Optional first-fork-release summary: after the bump, add a short prose paragraph under the generated `## [vX.Y.Z]` heading in `CHANGELOG.md`, amend the bump commit (`git commit --amend --no-edit`), and re-create the tag (`git tag -d vX.Y.Z && git tag -a vX.Y.Z -m "charmed.ico vX.Y.Z"`).
3. Run the bump:

   ```sh
   mise x cocogitto@latest -- cog check
   mise x cocogitto@latest -- cog bump --auto   # --minor / --patch / --version X.Y.Z to override
   ```

   This updates `package.json`, inserts the generated changelog section (from the baseline `v0.10.0` tag at `4b004b2` onwards the file is Cog-owned — do not hand-format it; `.oxfmtrc.json` ignores it), commits both, and tags `vX.Y.Z`.

4. Sanity-pack locally (optional but recommended):

   ```sh
   bun run pack   # writes charmedico-X.Y.Z.vsix (gitignored)
   ```

5. Publish:

   ```sh
   git push origin main v0.10.0 vX.Y.Z   # replace X.Y.Z; push baseline only the first time
   ```

   Pushing the release tag triggers `release.yml`. Do not also create the GitHub Release by hand — the workflow creates it (a release created with `GITHUB_TOKEN` would not retrigger publish workflows, which is why publishing lives in the tag workflow).

## What the workflow does

1. Gates: lint, format check, typecheck, duplicate check, build, generate.
2. Regenerates all preview webps (`bun run preview` variant sheets plus `scripts/previewSplit.ts` extended/original split) and fails before publishing if they differ from the committed `assets/*.webp` — regenerate and commit them first (see “Cut a release” step 1).
3. Extracts this version’s section from `CHANGELOG.md` as the release notes.
4. Packages and publishes the `.vsix` to the **VS Code Marketplace** via Trusted Publishing (OIDC, `trustedPublishing: true` — see prerequisites).
5. Creates the **GitHub Release** for the tag with those notes and uploads the `.vsix` as an asset.
6. Publishes the same `.vsix` to **Open VSX** (`OPEN_VSX_TOKEN`, non-blocking if it fails).

## Verify

- Actions tab: `Release` run is green (check the Open VSX step separately — it is allowed to fail).
- Marketplace listing shows the new version; Open VSX namespace page shows it too.
- Download the `.vsix` asset from the GitHub Release and install it locally (`Extensions: Install from VSIX…`) to smoke-test the exact shipped artifact.

## Rollback

- Marketplace/Open VSX: unpublish or yank the bad version from each registry’s portal, then ship a patch release — **never reuse a version number**.
- GitHub Release: delete the release (and the tag only if it was never published to a registry).
- Bad tag pushed but workflow failed before publishing: fix, delete and recreate the tag at the new commit, push again. Never force-push a tag that already published.

## Branch rules & repository settings

- `main` is governed by the ruleset in `.github/rulesets/main.json` (importable at **Settings → Rules → Rulesets → Import**): PR required, 1 approval (repository admins bypass approval only via pull request, so solo maintenance still works), `CI` + `Cog check` must pass and be up to date, conversations resolved, force-push and deletion blocked.
- Enable **Settings → Security → Private vulnerability reporting** so [SECURITY.md](../SECURITY.md) works as written.
- Repository secrets for publishing: only `OPEN_VSX_TOKEN` — Marketplace uses Trusted Publishing (OIDC) with no stored secret (see prerequisites above).
