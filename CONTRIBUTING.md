# Contributing to charmed.ico

Thanks for your interest in contributing. This repository is a maintained fork of [littensy/charmed-icons](https://github.com/littensy/charmed-icons); upstream credit and the MIT license are preserved in [README.md](README.md) and [LICENSE.md](LICENSE.md).

## Prerequisites

- Node.js ≥ 20 (repo engines; local development uses Node 24 via mise: `mise exec node@24.22.1 -- corepack pnpm <script>`)
- pnpm (pinned via `packageManager` in `package.json`, invoked through corepack)
- Cocogitto (`cog`) only for releases — see [docs/release.md](docs/release.md)

## Setup

```sh
git clone https://github.com/Lenghak/charmed.ico.git
cd charmed.ico
mise exec node@24.22.1 -- corepack pnpm install
```

## Project layout

- `icons/**/*.svg` — hand-maintained 16×16 source icons, grouped by folder (hyphens in registry keys become folder levels; design rules: [docs/icon-design.md](docs/icon-design.md))
- `src/defaults/file/icons.ts` / `folder/icons.ts` — keep-sorted association registries (exact filenames/extensions/languageIds/folders only; the VS Code theme engine has no globs or paths)
- `scripts/generate.ts` — builds `dist/themes/*` for the four palette variants from `scripts/palettes.ts` tokens
- `scripts/check/icons.ts` — structural + palette audit (0 errors required)
- `preview/` — gitignored visual-review artifacts (candidates, contact sheets, usage previews)

## Icon contributions (visual gate)

Icons are never merged on numbers alone. Follow [AGENT.md](AGENT.md) §3 and [docs/icon-design.md](docs/icon-design.md) §5:

1. Research the authoritative source (official product asset first, then Simple Icons/Devicon/Iconify — verify licence/trademark).
2. Put candidates in `preview/candidates/` only — nothing enters `icons/` yet.
3. Render a 16px contact sheet on light + dark beside real neighbours, plus a usage preview with real filenames.
4. A maintainer picks a variant visually; only then register it in `src/defaults/`, run the checks below, and open the PR.

House rules in brief: palette tokens only (new hue = new token in `scripts/palettes.ts` first), 1.5px stroke unless a documented exception applies, whole/half-pixel snapping, and fidelity order official-mark → optical fit → documented simplification → letter badge last.

## Code contributions

- Format with oxfmt (2 spaces): `pnpm format` — CI enforces `pnpm format:check`. Do not hand-maintain formatting; ESLint lints, oxfmt formats.
- Keep changes consistent with surrounding style, naming, and structure. One concern per commit.
- Commits must follow [Conventional Commits](https://www.conventionalcommits.org/) — CI runs `cog check`. Small caps type (`feat:`, `fix:`, `docs:`, `chore:`, `style:`), imperative subject.

## Before opening a PR

All must pass locally:

```sh
mise exec node@24.22.1 -- corepack pnpm lint
mise exec node@24.22.1 -- corepack pnpm format:check
mise exec node@24.22.1 -- corepack pnpm check-duplicates
mise exec node@24.22.1 -- corepack pnpm check-icons   # 0 errors
mise exec node@24.22.1 -- corepack pnpm typecheck
mise exec node@24.22.1 -- corepack pnpm generate
```

## Pull requests & branch rules

`main` is protected by a ruleset (`.github/rulesets/main.json`): changes land via pull request, the `CI` and `Cog check` status checks must pass, the branch must be up to date, review conversations must be resolved, and force-push/deletion are blocked. Repository admins bypass the approval requirement only through pull requests, so solo maintenance stays unblocked.

## Releases

Maintainers cut releases with Cocogitto (`cog bump`) — do not bump `package.json` by hand. See [docs/release.md](docs/release.md) for the full runbook.
