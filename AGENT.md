# AGENT.md — working guide for AI agents in this repo

Start here before touching icons. This file is the operating contract;
`docs/icondesign.md` is the design source of truth and `docs/backlog.md`
is the prioritized work queue. If this file and those docs disagree,
the docs win — flag the drift instead of silently following either.

## 1. Repository identity

- This repo (`Lenghak/charmed.ico`) is a **fork of
  [`littensy/charmed-icons`](https://github.com/littensy/charmed-icons)**.
  Upstream Charmed Icons draws heavy inspiration from Catppuccin Icons and
  the Monospace Theme (see README credits). Marketplace/Open VSX releases
  under the `littensy` publisher are upstream's; commits here are this
  fork's additions on top.
- It is a VS Code file/folder icon theme (4 palette variants:
  Base/Light/Soft/Warm), generated from hand-maintained SVGs:
  `icons/**/*.svg` (semantic slices: `folders`, `meta`, `generic`,
  `languages`, `frameworks`, `tools`, `platforms`, `data`, `test`) →
  `src/entities/catalog/manifest.ts` maps registry keys to asset paths →
  `scripts/generate.ts` → `dist/themes/*/theme.json` (palette-token hexes
  are string-replaced per variant).
- The codebase is Bun + TypeScript and feature-sliced: `src/app` (extension
  wiring), `src/entities/catalog` (manifest, defaults, associations),
  `src/features/packs` (built-in/scoped icon packs), `src/features/custom`
  (custom icon materialization), `src/shared` (types, theme, constants).
  Pack/custom-icon priority rules live in `docs/packs.md`.
- Verified baseline at time of writing: **662 manifest icons** (404 folder
  keys = 202 closed/open pairs + 258 other keys, including `_file`,
  `_folder`, `_folder_open`), extension `lenghakhok.charmedico` v0.15.0.
  This includes the re-approved Jest addition, Protobuf file + folder
  pair, Liquid, Jenkins, Groovy, Renovate, Caddy, NGINX, Bazel, OpenTelemetry, Helm, and their folder pairs (2026-12-17/18).
  _Always re-verify_ (`git status -sb`, `git log --oneline -3`,
  `bun run check-architecture`) before quoting numbers.

## 2. Read first

1. `docs/icondesign.md` — measured baseline, icon families, brand-fidelity
   decision order, production rules, exceptions registry, validation split.
2. `docs/backlog.md` — what to build next, in what order, and what is
   rejected/impossible (with the engine reasons).
3. `docs/packs.md` — scoped icon packs, custom icons, priority rules, diagnostics.
4. `README.md` — user-facing usage/settings (upstream content + fork note).
5. `CONTRIBUTING.md` — contribution gates and PR rules.

## 3. Non-negotiable workflow (visual gate)

Icons are **never** committed on numbers alone. For every new icon or
association change:

1. **Brief & research** — find the authoritative source (official product
   asset first, then Simple Icons / Devicon / Iconify — check
   licence/trademark). Record the fidelity mode (**reproduce** exact mark,
   **adapt** to Charmed's 16px grammar, or **invent** when no reference
   exists), the exact triggers, and false-positive risk. Keep the brief in
   the preview notes/commit message; no separate form required.
2. **Candidates in `preview/candidates/` only** — palette-token recolours,
   fit variants. Nothing enters `icons/` yet.
3. **Validate before rendering** — run palette/structure checks on
   candidates (viewBox, palette hexes, forbidden elements, stroke, holes);
   use `icon_tool.py audit` or local scripts as a failure detector, not a
   ranker. Optional skill-research heuristic: ink coverage at 64px under
   ~16% reads thin, over ~21% is safe — treat as a flag, not a target.
4. **16px contact sheet** (light + dark, beside real neighbours) — include
   a 12/16/20/24/32px ladder and a squint/blur check to compare optical
   mass. Match neighbour ink weight (~12px tiles / 13.5px bare glyphs), not
   oversized marks.
5. **Usage preview** — simulated Zed + VS Code Dark + VS Code Light trees
   at actual 16px with real filenames; judge the glyph in filename-label
   context. A simplified preview (one PNG or long listing) is acceptable.
6. **Human picks a variant.** Cap revisions at **3 fix iterations** per
   candidate; if it still fails, change the concept or fidelity mode rather
   than micro-tweaking. Rubric scores are advisory (good at catching
   failures, poor at ranking winners); never auto-promote.
7. Only then implement: add the asset under its semantic slice + a
   `manifest.ts` entry + registry associations (and a pack entry if the
   mapping is framework-scoped), run the checks below, and commit/push
   (one conventional commit per icon/bundle).
8. Association-only bundles follow the same gate (existing icons shown on
   their new filenames in the usage preview before committing).

Environment notes: Bun is the package manager — use
`mise x bun@latest -- bun <cmd>` (or a globally installed bun) for installs
and scripts. Node 24 via mise is needed for the cog bump hook
(`npm pkg set`). On Linux/macOS use `python3` for helper scripts; on
Windows `python` may be the Microsoft Store stub — use the full Python
path. A Chromium-based browser is required for `bun run preview` (set
`CHROME_PATH` if auto-detection misses it).

## 4. Design rules (summary — docs/icondesign.md prevails)

- **Canvas:** `viewBox="0 0 16 16"`, `width`/`height` 16, root `fill="none"`.
- **Palette:** every fill/stroke is a `basePalette` hex from
  `scripts/palettes.ts` (43 tokens, 42 unique values). New hue = new token
  first, so all 4 variants remap. Literal `black`/`white` only deliberately
  (checker warns; they don't remap). Sole non-palette exceptions:
  `wally*` (see registry in docs).
- **Stroke:** house standard **1.5px**, round caps/joins. Documented
  painted exceptions only: `nuxt` 2px, `gleam` smile 0.75px, `graphql`
  inner triangle 1.1px (optical correction for crowded joins); the
  `folder_game` closed mask uses stroke-width 73 in Phosphor's 256-grid
  (construction-only, excluded from paint scans).
- **Families:** letter badges (squircle + knocked-out letters, only when the
  official mark is letter-based) · bare glyphs (~13–14px optical box) ·
  duotone data glyphs · folders (body + front-right-bleeding glyph;
  closed/open share the byte-identical glyph path, body-only swap; both
  bodies use the glyph-contour mask carve (open uses the uncut
  `_folder_open` stroke frame masked like closed) — see
  `docs/icondesign.md` §2.4) · `-config`/`-lock`/`-def` satellites reuse
  the base glyph.
- **Review discipline:** judge renders (16px + ladder), not path code; a
  fresh second pass is required; max 3 fix iterations per candidate; a mark
  that only reads enlarged has failed. The human maintainer decides the
  winner.
- **Brand-fidelity order:** (1) official mark, uniform fit + palette
  recolour → (2) optically fitted/enlarged → (3) minimally simplified for
  16px, documented exception → (4) recognizable alternative official mark →
  (5) letter badge as last-resort documented exception. A simplified mark
  that stays recognizable beats a faithful mark that collapses at 16px
  (readability ≠ recognizability; judge in filename-label context).
- **Engine limits:** VS Code themes offer only exact filenames, (dotted)
  extension suffixes, languageIds, folder basenames. **No globs, paths,
  prefixes, or content sniffing** — never promise path-aware icons.
  Exact names beat suffixes; brands never ride generic suffixes unless the
  maintainer explicitly decides so (see Nest roles exception). Folder
  icons cost 2 files (closed + open).

## 5. Naming conventions

- Repo icons: semantic slices under `icons/` (`folders`, `meta`,
  `generic`, `languages`, `frameworks`, `tools`, `platforms`, `data`,
  `test`), max 3 folder levels below `icons/`; folder names are
  single-word/camelCase with no `-`/`_`. Asset paths are decoupled from
  registry keys by `src/entities/catalog/manifest.ts`; keys remain
  kebab-case (`nest-controller`, `code-of-conduct`) and never derive
  from path punctuation. Folder pairs live in `icons/folders/`
  (`game.svg` + `gameOpen.svg` for keys `folder_game` / `folder_game_open`).
- Registry entries live in `src/entities/catalog/fileIcons.ts` /
  `folderIcons.ts` (keep-sorted, duplicate-free via
  `bun run check-duplicates`); every asset also needs a `manifest.ts` entry.
  Framework-scoped mappings belong in a pack
  (`src/features/packs/builtins`, `docs/packs.md`) rather than defaults.
  Source is feature-sliced: `src/app`, `src/entities/catalog`,
  `src/features/packs`, `src/features/custom`, `src/shared`; scripts are
  camelCase (`scripts/listIcons.ts`, `scripts/previewSplit.ts`).
- Local review artifacts live **only** in the gitignored `/preview/`
  folder, generically named for all icons (never per-icon ignore lines):
  `preview/<topic>.html`, `preview/contact-<topic>.png`,
  `preview/candidates/<icon>.svg` (chosen) / `<icon>-<variant>.svg`
  (rejected references), plus any ad-hoc local render/contact scripts.
  Tracked `assets/*.webp` palette/extended sheets are generated by
  `bun run preview` and `bun scripts/previewSplit.ts` (32px display sheets,
  README/release artifacts) — regenerate and commit them only as part of
  the release step in `docs/release.md`, never by hand. Never commit
  `preview/`, `dist/`, `node_modules`.

## 6. Validation (all must pass before commit)

```sh
bun run generate           # rebuild dist themes
bun run check-duplicates   # association duplicates
bun run check-icons        # SVG structure + palette (0 errors required)
bun run check-architecture # manifest/file parity + naming/depth
bun run check-packs        # built-in pack refs/cycles
bun run test               # pack/custom-icon resolver tests
bun run typecheck
bun run lint
bun run format:check
```

CI also runs `bun run build`. `bun run preview` /
`bun scripts/previewSplit.ts` are only for refreshing the tracked
`assets/*.webp` sheets (release step, `docs/release.md`).

`scripts/check/icons.ts` encodes the machine rules (viewBox, palette-only
hexes with the `wally*` exemption, forbidden elements/external refs,
duplicate in-file ids = errors; stroke ≠1.5, literal colours, >3 paths/
colours, ids present = warnings for human review). Mask/clip internals are
excluded from paint scans (construction), so `folder_game`'s mask
stroke-width is not a stroke warning. The external _Icon Design_ audit tool
agrees with it; the in-repo checker is authoritative. `check-architecture`
verifies every SVG on disk has a manifest entry, every manifest path exists,
and folder/file naming/depth rules pass. `check-packs` checks built-in pack
`extends`/cycles and icon-key references; `bun run test` covers resolver
priority and custom-icon behavior. Spot-check the generated
`dist/themes/*/theme.json` for your new mappings (e.g.
`"nest-cli.json":"nest"`).

## 7. Skills, tools, and references

Used in this fork's workflow (provenance also in `docs/icondesign.md`):

- _Icon Design_ skill — Jaksen Charles
  ([Jaksenc/icon-design](https://github.com/Jaksenc/icon-design), Codrops):
  `icon_tool.py` `audit`/`gallery`/`check` informed corpus audits and
  neighbour comparisons. Its `currentColor`/stroke host assumptions and its
  rejection of masks/defs/clips in `check`/`gallery` are **not** adopted
  over Charmed rules. Cloned copies may live under
  `/tmp/opencode/iconskills/` (or `%TEMP%\opencode\...`); re-clone if
  missing — never vendor them into this repo.
- _Logo Design Skill_ — Kaan Kızıltug
  ([kaankiziltug/logo-design-skill](https://github.com/kaankiziltug/logo-design-skill),
  Codrops; Open Design listing:
  https://open-design.ai/skills/logo-design/): `render_png.py` (Chrome
  backend) is borrowed for preview rendering, and its concept-sheet /
  16px-test / optical-centring principles were applied to the extension
  logo (`assets/icon.svg` → `assets/icon.png`) — file-icon work still
  follows Charmed's own 16px rules above.
- MCPMarket _Icon Designer_ (`willsigmon/sigstack`): evaluated and
  **rejected** — upstream 404/dead, Apple-platform scope mismatch.

Researched agent skills (2026-12-17, cloned under `/tmp/opencode/iconskills/`;
never vendored into this repo):

- _make-icons_ — chairs44
  ([chairs44/make-icons](https://github.com/chairs44/make-icons)):
  **adopted** fidelity modes (reproduce / adapt / invent), the fresh second
  visual pass on the rendered artifact, construction maps, painted-edge
  clearance and equal-scale reference comparison; **rejected** its default
  24-unit grid / `currentColor` / outline-first family defaults.
- _icon-designer-skills_ — Paldom
  ([Paldom/icon-designer-skills](https://github.com/Paldom/icon-designer-skills)):
  **adopted** the brief → draw → critique → export separation, the critique
  rubric (mass/ink coverage, 16px hard gate, one Gestalt device,
  3-iteration cap, human gate, "failure detector not ranker"), and
  deterministic lint before human review; **rejected** its 1024px app-icon
  tile/dark-grey background house style and symmetric-glyph constraint for
  file icons.
- _icon-craft_ — instantX-research
  ([instantX-research/skills](https://github.com/instantX-research/skills)):
  **adopted** the 7 laws / anti-emoji stance, pixel alignment, optical
  weight and style-archetype vocabulary; **rejected** its 24px canvas,
  `currentColor` and 20dp active-area defaults.
- _custom-icons-skill_ — JKc66
  ([JKc66/custom-icons-skill](https://github.com/JKc66/custom-icons-skill)):
  **adopted** the asset contract, one pipeline per asset, pilot-then-set for
  multi-icon work, validator + visual checklist, and preserving an existing
  SVG's conventions/IDs when native; **rejected** its 24/1024 defaults.
- _icon-design-skill_ — Damond-Fung
  ([Damond-Fung/icon-design-skill](https://github.com/Damond-Fung/icon-design-skill)):
  **adopted** style-scan / screenshot analysis vocabulary for briefs;
  **rejected** its image-generation-first workflow and 24px/`currentColor`
  output conventions.
- _generate-icons_ — sergiobanhos
  ([sergiobanhos/generate-icons](https://github.com/sergiobanhos/generate-icons)):
  **adopted** style-sheet-first derivation from existing tokens, sample
  proof next to real UI, and a review catalog; aligns with Charmed's
  palette-token pipeline.
- Agent Skills standard
  ([agentskills.io/specification](https://agentskills.io/specification),
  [anthropics/skills](https://github.com/anthropics/skills)): `SKILL.md`
  folder format; if a repo-local skill is added later, follow the standard
  (`name`/`description` frontmatter; optional scripts/references/assets).

Worth consulting (not adopted wholesale; most assume `currentColor`):

- **Brand sources:** Simple Icons (CC0 drawings, trademark remains),
  Devicon (JVM/frontend variants), Iconify aggregates, official product
  repos/assets. Always verify licence + brand guidelines.
- **16px references:** VS Code Modern Icons (16 canvas, ~14px footprint,
  JS/TS tiles), Material Icon Theme (association/clone patterns, e.g. the
  Nest pack), Catppuccin Icons (16 canvas, palette-only discipline —
  Charmed's ancestor), vscode-icons (broad coverage checklist).
- **QA/optimisation:** SVGLint concepts (already encoded in
  `scripts/check/icons.ts`); SVGO only with before/after 16px visual
  comparison — aggressive optimisation destroys small-size detail.
- **Pixel-accuracy references:** Material Design icon guidance (live area,
  on-pixel placement, optical corrections) and Apple HIG Icons/SF Symbols
  (simplify, consistent weight, optical alignment) — cited in
  `docs/icondesign.md` research trail.

## References consulted and distilled knowledge

Substantive links actually read/searched during this fork's icon work
(not every outbound link on those pages). Keep this list current: when a
future agent reads a new source for a decision, append it here in the
same commit as the work it informed.

### Origin links supplied for this fork

- Fork repo: https://github.com/Lenghak/charmed.ico
- Codrops Discover — _Icon Design_:
  https://tympanus.net/codrops/discover/icon-design/
  → skill repo https://github.com/Jaksenc/icon-design (used: `icon_tool.py`
  audit/gallery; cloned/read in session)
- Codrops Discover — _Logo Design Skill_:
  https://tympanus.net/codrops/discover/logo-design-skill/
  → skill repo https://github.com/kaankiziltug/logo-design-skill
  (used: `render_png.py` Chrome renderer for previews only; redesign equity
  audit + concept-sheet / 16px-test principles applied to the `assets/icon`
  logo refresh — original violet/pale gradients and +15° tilted square kept,
  only the centre square hole changed to a sparkle cut-out)
- Open Design listing of the same skill (reviewed 2026-12-15):
  https://open-design.ai/skills/logo-design/
  (editorial summary of the upstream `SKILL.md` above; no separate tooling
  bundled — upstream repo remains the source)
- MCPMarket _Icon Designer_ (`icon-designer-1`):
  https://mcpmarket.com/tools/skills/icon-designer-1 — listing read via
  search; upstream https://github.com/willsigmon/sigstack **404/dead**,
  author https://github.com/willsigmon — evaluated and rejected

### Platform icon-design guidance (distilled)

- Apple HIG — Icons:
  https://developer.apple.com/design/human-interface-guidelines/icons.md
  — highly simplified recognizable designs; too much detail reads as
  confusing/unreadable; keep size/detail/weight/perspective consistent;
  adjust dimensions for visual weight; optical alignment corrections are
  small but high-impact.
- Apple HIG — SF Symbols:
  https://developer.apple.com/design/human-interface-guidelines/sf-symbols.md
  — enclosing a symbol in a shape can improve small-size legibility;
  weights/scales are optically adjusted per size, not linearly scaled.
- Material Design 3 — Icons:
  https://m3.material.io/styles/icons/designing-icons — simplify for
  clarity, bold graphic shapes, one consistent style; live area
  (content ≈20dp in 24dp ≈ 13.3px at our 16px canvas); position
  “on pixel” (integer coordinates); complex shapes get optical
  corrections using the system's geometric forms without distortion
  (paperclip uses 1.5 of the available 2dp stroke).
- Material Design 2 — System icons (historical grid/keyline detail):
  https://m2.material.io/design/iconography/system-icons.html
- NN/g — Icon Usability: https://www.nngroup.com/articles/icon-usability/
  — most icons are ambiguous without familiar metaphors; always pair
  with visible text labels; keep designs simple/schematic; intricate
  detail fails at small sizes; test recognizability + memorability.
- NN/g — Usability Testing of Icons:
  https://www.nngroup.com/articles/icon-testing/ — recognizability is
  best tested out-of-context (shape identification without label).
- NN/g — Icon Usability: When/How to Evaluate:
  https://www.nngroup.com/articles/how-to-test-digital-icons/ —
  **recognizability** (identify the depicted shape) ≠ **interpretation**
  (infer the meaning); test both; familiarity interference is real
  (hamburger-menu study:
  https://www.nngroup.com/articles/hamburger-menu-icon-recognizability/).

### VS Code / file-theme specifics

- VS Code Modern Icons (Microsoft, in-tree reference theme):
  https://github.com/microsoft/vscode/blob/main/extensions/theme-modern-icons/README.md
  — 16×16 viewBox, transparent background, glyphs near a **14px footprint**,
  JS/TS keep full-canvas rounded tiles with transparent lettering.
- File Icon Theme guide:
  https://code.visualstudio.com/api/extension-guides/file-icon-theme.md
  — `iconDefinitions` + file/folder/language associations only.
- Contribution points (command-icon spec: 16×16, 1px padding → 14×14):
  https://code.visualstudio.com/api/references/contribution-points
- Material Icon Theme CONTRIBUTING (pixel-perfect 16px practice):
  https://github.com/material-extensions/vscode-material-icon-theme/blob/main/CONTRIBUTING.md
  — design at displayed 16×16, snap edges to grid, avoid decimals
  (“ghost pixels”), simplify detail that won't survive (elephant example);
  repo: https://github.com/material-extensions/vscode-material-icon-theme
  (Nest pack precedent: exact config names for brands, per-role colour
  clones only inside an opt-in pack — `src/core/icons/fileIcons.ts`).
- Catppuccin Icons CONTRIBUTING (Charmed's credited ancestor):
  https://github.com/catppuccin/vscode-icons/blob/main/CONTRIBUTING.md
  — 16×16 canvas, palette colours only, anchors on whole/half values;
  repo https://github.com/catppuccin/vscode-icons (incl. the simplified
  stroke `nest.svg` used as precedent for Nest C candidate).

### Brand sources actually used per icon

- Simple Icons raw paths fetched/read (CC0 drawings; trademarks remain
  with owners — verify brand guidelines per mark):
  `biome.svg`, `graphql.svg`, `nestjs.svg`, `storybook.svg` under
  https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/
  (`nitro.svg` there is 404 — open request:
  https://github.com/simple-icons/simple-icons/issues/15196)
- Biome: language support https://biomejs.dev/introduction/language-support/
  · config discovery order (`biome.json`, `biome.jsonc`, `.biome.json`,
  `.biome.jsonc`) https://biomejs.dev/configuration/configure-biome/
  · logo meaning (triangle=mountains/soil, curl=wave/ocean)
  https://biomejs.dev/blog/roadmap-2024/
  · official emblem source
  https://raw.githubusercontent.com/biomejs/resources/main/svg/icon-light-mono.svg
  (Simple Icons Biome path derived from it:
  https://github.com/simple-icons/simple-icons/pull/10203;
  Devicon request/PR: https://github.com/devicons/devicon/issues/2107,
  https://github.com/devicons/devicon/pull/2108)
- GraphQL: official brand guidelines (hexagraph, Rhodamine `#E10098`,
  single-colour / “don't redraw” rules) https://www.graphql.org/brand/
- Nitro: official asset https://nitro.build/icon.svg (gradient swirl-N),
  Iconify mirror https://api.iconify.design/unjs/nitro.svg,
  UnJS design kit https://unjs.io/design-kit/
- Storybook: brand repo + Coral `#FF4785`
  https://github.com/storybookjs/brand/ ·
  config at `.storybook/main.ts` https://storybook.js.org/docs/configure/index
  and https://storybook.js.org/docs/api/main-config/main-config
- Histoire (separate product, _not_ Storybook): detected config files
  `histoire.config.{ts,js}`, `.histoire.{ts,js}`
  https://histoire.dev/guide/config ·
  https://histoire.dev/reference/config
- NestJS: Simple Icons `nestjs` path (above) = same drawing as
  https://raw.githubusercontent.com/nestjs/nestjs.com/master/public/logo.svg
  and Material Icon Theme `nest.svg`
  (https://cdn.jsdelivr.net/npm/material-icon-theme@5.37.0/icons/nest.svg)
- Upstream request that started this fork's brand work:
  https://github.com/littensy/charmed-icons/issues/121
  (“Add support for biome.json/jsonc files”, still open upstream)

### Agent-skill research pass (2026-12-17)

Cloned, read, and evaluated; copies live under `/tmp/opencode/iconskills/`
(never committed):

- **Jaksenc/icon-design** — <https://github.com/Jaksenc/icon-design>:
  `icon_tool.py` `audit`/`gallery`/`check`; references read:
  `system-decisions`, `vector-construction`, `optical-review`, `review-loop`,
  `tooling`. Charmed audit run on 2026-12-17: 295 inspected, 640 advisory
  findings — 601 `hardcoded-color` (expected palette hexes), 25 `svg-id`,
  6 `duplicate-svg-id`, 1 `opaque-white-cutout` (`tools/eslint.svg` white
  overlay), 7 `stroke-weight-outlier`; advisories triaged against Charmed
  rules, not auto-fixed. Note `check`/`gallery` reject masks/defs/clips, so
  masked `folder_game` files need the consumer pipeline.
- **chairs44/make-icons** — <https://github.com/chairs44/make-icons>:
  `SKILL.md`, `references/construction.md`, `references/fidelity-review.md`;
  fidelity modes reproduce/adapt/invent, fresh second pass, silhouette-first
  contours, painted-edge clearance, equal-scale reference comparison;
  `scripts/specimen.py` / `compare.py` concepts. Default 24-grid outline is
  not adopted.
- **Paldom/icon-designer-skills** —
  <https://github.com/Paldom/icon-designer-skills>: `icon-brief`,
  `icon-draw`, `icon-critique`, `critique-rubric.md`, `design-principles.md`;
  ink-coverage thresholds (≈<16% thin / >≈21% safe at 64px), 16px silhouette
  hard gate, one Gestalt device, naming/mass tests, 3-iteration cap, human
  picks; rubric is a failure detector, not a ranker (self-review bias; taste
  out of scope; lint-clean ≠ good). 1024px app-icon tile/dark-grey
  background house style rejected for file icons.
- **instantX-research/skills (`icon-craft`)** —
  <https://github.com/instantX-research/skills>: 7 laws/anti-emoji stance,
  6 style archetypes, optical/pixel rules, anti-patterns. 24px/`currentColor`/
  20dp active-area defaults rejected.
- **JKc66/custom-icons-skill** —
  <https://github.com/JKc66/custom-icons-skill>: asset contract, native/
  traced/raster branches, pilot before set, validator + visual checklist,
  preserve existing host conventions.
- **Damond-Fung/icon-design-skill** —
  <https://github.com/Damond-Fung/icon-design-skill>: style-scan/screenshot
  analysis vocabulary and style templates; image-generation-first workflow
  rejected.
- **sergiobanhos/generate-icons** —
  <https://github.com/sergiobanhos/generate-icons>: derive a style sheet from
  project tokens/theme/existing icons, prove with a sample beside real UI,
  ship a review catalog.
- **Agent Skills standard** — <https://agentskills.io/specification> and
  <https://github.com/anthropics/skills>: standard `SKILL.md` folder format
  (frontmatter `name`/`description`; optional scripts/references/assets).
- **vscode-icons contribution guide** —
  <https://raw.githubusercontent.com/vscode-icons/vscode-icons/master/AGENTS.md>:
  file/folder contribution layout reference; no new technique adopted.

### Further research leads (not independently verified here)

- _Ink_, _SVG Generator_, _SVG Skill_ — no URLs supplied.
- Logo/icon sources: Devicon https://github.com/devicons/devicon ·
  Iconify aggregates · _Skill Icons_ (reference only)
- Themes to study: https://github.com/vscode-icons/vscode-icons ·
  https://github.com/thang-nm/Catppuccin-Perfect-Icons ·
  https://github.com/thang-nm/Flow-Icons
- SVG QA/optimisation: SVGLint https://github.com/simple-icons/svglint
  (concepts now encoded in `scripts/check/icons.ts`) ·
  SVGO https://github.com/svg/svgo (visual-compare before accepting) ·
  https://jakearchibald.github.io/svgomg/ ·
  https://github.com/xmodar/svgo

### Distilled knowledge (the short version)

- Fidelity first, but a mark nobody can read at 16px has failed the job:
  verbatim → fit/enlarge → minimal optical simplification (documented
  exception, e.g. GraphQL) → recognizable alternative → letter badge last.
- Brief before drawing: name the fidelity mode (reproduce/adapt/invent),
  source, exact triggers and 16px risk; then judge the rendered artifact,
  not the path code (fresh second pass).
- House stroke is **1.5px** (json's filled arms included); thinner strokes
  only as a documented optical correction for crowded joins (`gleam` smile
  0.75, `graphql` inner triangle 1.1; mask construction excepted).
- Prefer a filled silhouette with cut-out detail over linework; test mass
  (ink coverage ≈<16% at 64px is thin, >≈21% safe — a heuristic). One
  dominant Gestalt device; 16px legibility is a hard gate.
- Cap fix iterations at 3 per candidate; if it still fails, change the
  concept or fidelity mode. Linters/rubrics catch failures, they do not
  rank winners; the human maintainer always picks and nothing is
  auto-promoted.
- Compare candidates beside neighbours at 12/16/20/24/32px on light/dark
  with a squint/blur check; match ink weight (tiles ~12px, bare glyphs
  ~13.5px), never oversized marks.
- Half-pixel edges are the main 16px defect; whole/half-pixel snapping
  (Catppuccin/Material VS Code guidance) beats extra detail.
- File icons are always read next to their filename label — judge
  recognizability of the _shape_ separately from _interpretation_ in
  context (NN/g), and weight-match against the actual neighbouring rows.
- The VS Code theme engine is exact-name/suffix/language/folder only:
  most “smart” proposals (path globs, project detection, profile
  patterns) are impossible — check `docs/backlog.md` §0 before promising
  any pattern.

## 8. Current status and what's next

Done (all pushed, each preview-gated): Biome · GraphQL · Nitro · Storybook
retained · Nest base + role clones/pack · folder_game mask-cut · Kubb ·
OpenAPI/Swagger · Clojure · Maven · Gradle · shadcn · Vitest · Jest
(re-approved from #20: `tools/jest.svg` + full-glyph `folder_jest` pair) ·
Prisma · Prometheus · Grafana · Protobuf (re-approved from #123: JetBrains
split-chevron original, palette-mapped, 14px fit + full-glyph
`folder_proto` pair on `grayFolder`) · Liquid (re-approved from #116:
Material drop silhouette in `blue` with mask-carved highlight) · Groovy
(re-approved from #20: Material stylized-G mark in `teal`, bolded with
same-colour outline; no folder) · Jenkins (re-approved from #20: exact
Devicon full official butler + red circle, 12 literal brand hexes preserved
Wally-style) · Renovate (re-approved from #20: Simple Icons bold
paint-roller in `teal` + full-glyph `folder_renovate`/`folder_renovate_open`
pair on `blueFolder`) · Caddy (re-approved 2026-12-18: simplified Charmed
lock glyph filled `green`; official lock+link vector rejected) · NGINX
(re-approved 2026-12-18: rounded C-family hex container + exact N glyph,
original green/white Wally-style) · Bazel (re-approved from 5e1e667: Rounded C
faceted heart in palette tokens + new `deepGreen` token) · OpenTelemetry
(re-approved from 5e1e667: exact Devicon telescope, original blue/amber
Wally-style) · Helm (re-approved from 5e1e667: MDI ship’s wheel in
`tealFolder`) · 34 language-named folder pairs (2026-12-18: every
`icons/languages/*` glyph without an exact-name folder now has a mask-cut
folder pair and exact folder-name mapping) · 22 more language/tool/data
folder pairs (2026-12-18: css/html/scss, astro, binary, cmake, csv, docker,
git, godot, hcl, ini/config languages, prisma, react, svelte, terraform,
text, toml, vue, workflow, xml, yaml) · Docker 2026 logo refresh
(official Moby whale without containers in `teal`; folder pair updated) ·
Loki and Tempo (re-approved from 5e1e667: fresh official Grafana Labs
marks in flat `orangeFolder`; Loki same-colour outline for 16px weight) ·
TanStack (fresh Simple Icons emblem in `red` + 25 product color clones from
official categories + opt-in `tanstack` pack mapping 100 `<product>.{ts,tsx,js,jsx}` suffixes) · SBT (official wordmark in `orange` with same-colour
outline) · Ant (original Charmed ant mascot in `red` following PHP/Gradle
style) · Framework packs (2026-12-18: new `solid`, `qwik`, `preact`, `lit`,
`alpine`, `angular`, `ember`, `rxjs` (+6 concept variants), `tsrx` file
icons + `folder_solid`/`qwik`/`preact`/`lit`/`alpine`/`angular`/`ember`/
`rxjs` mask-cut pairs; default `.tsrx` → `tsrx`; 12 opt-in framework packs
`react`, `solid`, `qwik`, `preact`, `svelte`, `vue`, `lit`, `alpine`,
`angular`, `ember`, `rxjs` (35 suffix associations), `astro` mapping
component extensions + folder scopes; `folder_react` redundant clipPath refs
cleaned; 14 built-in packs total, default `[nest]`) · file-icon TODO
completion (2026-12-19: Deno/Fresh renewed from IconShelf
`thesvg-color` + updated `folder_deno`/`folder_fresh`; `jsr`, `pnpm`,
`gatsby`, `firebase`, `flutter`, `commitlint` (TheSVG mark, `_^` only),
`commitizen` (VS Code Icons filled mark, rounded corners), `esbuild` (TheSVG chevrons only, rounded 14px), `cspell` (MDI spellcheck, 14.5px), `husky` (Phosphor paw in yellow), `ini` (YAML curly brackets + gray 2px key lines), `spring` (Phosphor leaf-fill, clean rounded leaf, no stroke; config/profile filenames + languageIds), `editorconfig` (File Icons filled-only via `paper` token + `folder_editorconfig` pair), `env` (gray cog same as properties/config), `properties` (gray cog), `lest` +
`Gemfile`/`Gemfile.lock` → ruby and `jvm.options`/`.jvmopts`/`lombok.config`
→ java; no held file-icon TODOs remain) · OS/distro + Winc folder pairs
(39 pairs / 78 SVGs: 36 Linux distros incl. Tux, Alpine Linux, elementary OS,
Tails, Ubuntu flavors, NixOS + macOS, Windows, Winc; rounded 0.9px corner
fillets except Devuan/Winc/Linux restored, original Tux cutout mask,
normalized line-art weights) ·
Tier-0 association bundles (JVM,
Vue/Nuxt, VitePress/stores, OTel/DB/DevOps, Nest/TS) ·
catalog slicing + manifest + scoped icon packs/custom icons · docs/checker
refresh.

Removed as unapproved/withdrawn: 13 assets remain removed from `ab77cc5`
(#20: Office suite, Pug, Stylus; example/moonwave folder pairs restored 2026-12-21) and 1 in
`5e1e667` (Shader; Clojure restored in `4086418`; Loki, Tempo, TanStack, and
Ant shipped 2026-12-18). Jest and Protobuf were re-attempted through the
preview gate and shipped 2026-12-17; Liquid shipped 2026-12-17; Jenkins,
Groovy, Renovate, Caddy, NGINX, Bazel, OpenTelemetry, Helm, Loki, Tempo,
TanStack, SBT, Ant, and the framework pack batch shipped 2026-12-18. Remaining removed icons are **not** in the active queue until the
maintainer approves a subset. Kustomize/Pulumi were never
committed (preview candidates only).

Next, per `docs/backlog.md`: maintainer decides which remaining removed
brands (if any) to re-attempt, then approved Tier-1 brands one at a time
through the preview gate. Tier-0 association leftovers shipped 2026-12-17
(`.sbt`/`build.sbt` → scala, `libs.versions.toml` → package-config,
`lombok.config` → config). Deferred/
rejected items and engine impossibilities stay in the backlog; do not
resurrect rejected suffix/path branding without an explicit maintainer
decision recorded in `docs/icondesign.md`.

## 9. Git conventions

- Conventional commits, one concern per commit:
  `feat: add <icon> for <files>`, `fix: …`, `docs: …`, `chore: …`.
- Preview artifacts, `dist/`, `node_modules` stay uncommitted (ignored).
- Amend only unpushed commits; once pushed, fix forward with a new commit.
- Push after verified commits when the maintainer says to proceed;
  report ahead/behind state honestly.

## 10. AI-assistance disclosure

Icons and audits in this fork are **AI-assisted**: candidate SVGs are
generated by an agent from official source artwork, recoloured to palette
tokens, and iterated against rendered 16px previews; backlog audits were
produced by parallel AI subagents against the live inventory. A human
maintainer approves every variant visually (Zed + VS Code Dark/Light
usage previews, 16px ladder) before it is registered or committed; rubric
or linter scores are never treated as approval. Icons removed in #20 and
`5e1e667` were unapproved/withdrawn work and are excluded from shipped
claims, except Jest and Protobuf which were re-approved through the
preview gate. When in doubt, stop and show the preview — never commit an
unseen design.
