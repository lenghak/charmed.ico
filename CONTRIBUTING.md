# Contributing to charmed.ico

Thanks for your interest in contributing. This repository is a maintained fork of [littensy/charmed-icons](https://github.com/littensy/charmed-icons); upstream credit and the MIT license are preserved in [README.md](README.md) and [LICENSE.md](LICENSE.md).

## Prerequisites

- Bun (pinned via `packageManager` in `package.json` — `mise x bun@latest -- bun <cmd>` works without a global install) and Node.js ≥ 20 for tool binaries that use a `node` shebang (CI sets up Node 24 explicitly)
- Cocogitto (`cog`) only for releases — see [docs/release.md](docs/release.md)

## Setup

```sh
git clone https://github.com/Lenghak/charmed.ico.git
cd charmed.ico
bun install
```

## Project layout

- `icons/**/*.svg` — hand-maintained 16×16 source icons in semantic slices (`folders`, `meta`, `generic`, `languages`, `frameworks`, `tools`, `platforms`, `data`, `test`); registry keys map to paths via `src/entities/catalog/manifest.ts`; folder names have no `-`/`_` (design rules: [docs/icon-design.md](docs/icon-design.md))
- `src/entities/catalog/fileIcons.ts` / `folderIcons.ts` — keep-sorted association registries (exact filenames/extensions/languageIds/folders only; the VS Code theme engine has no globs or paths)
- `src/features/packs` / `src/features/custom` — icon pack priority resolver and custom icon materialization (see [docs/packs.md](docs/packs.md))
- `scripts/generate.ts` — builds `dist/themes/*` for the four palette variants from `scripts/palettes.ts` tokens
- `scripts/check/icons.ts` / `architecture.ts` / `packs.ts` — structural, palette, folder/manifest and pack audits (0 errors required)
- `preview/` — gitignored visual-review artifacts (candidates, contact sheets, usage previews)

## Icon contributions (visual gate)

Icons are never merged on numbers alone. Follow [AGENT.md](AGENT.md) §3 and [docs/icon-design.md](docs/icon-design.md) §5:

1. Research the authoritative source (official product asset first, then Simple Icons/Devicon/Iconify — verify licence/trademark).
2. Put candidates in `preview/candidates/` only — nothing enters `icons/` yet.
3. Render a 16px contact sheet on light + dark beside real neighbours, plus a usage preview with real filenames.
4. A maintainer picks a variant visually; only then register it in `src/entities/catalog/`, run the checks below, and open the PR.

House rules in brief: palette tokens only (new hue = new token in `scripts/palettes.ts` first), 1.5px stroke unless a documented exception applies, whole/half-pixel snapping, and fidelity order official-mark → optical fit → documented simplification → letter badge last.

## Code contributions

- Format with oxfmt (2 spaces): `bun run format` — CI enforces `bun run format:check`. Do not hand-maintain formatting; oxlint lints, oxfmt formats.
- Keep changes consistent with surrounding style, naming, and structure. One concern per commit.
- Commits must follow [Conventional Commits](https://www.conventionalcommits.org/) — CI runs `cog check`. Small caps type (`feat:`, `fix:`, `docs:`, `chore:`, `style:`), imperative subject.

## Before opening a PR

All must pass locally:

```sh
bun run lint
bun run format:check
bun run check-duplicates
bun run check-icons   # 0 errors
bun run typecheck
bun run generate
```

## Pull requests & branch rules

`main` is protected by a ruleset (`.github/rulesets/main.json`): changes land via pull request, the `CI` and `Cog check` status checks must pass, the branch must be up to date, review conversations must be resolved, and force-push/deletion are blocked. Repository admins bypass the approval requirement only through pull requests, so solo maintenance stays unblocked.

## Releases

Maintainers cut releases with Cocogitto (`cog bump`) — do not bump `package.json` by hand. See [docs/release.md](docs/release.md) for the full runbook.
