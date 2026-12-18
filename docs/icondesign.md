# Charmed icon design system

Source of truth for designing, reviewing, and validating icons in this fork.
Technical rules are enforced by `scripts/check/icons.ts`; this document covers
the design rules, measured baseline, and exceptions that a script cannot judge.

## 1. Measured baseline

Audited over all SVGs in `icons/` (432 files at time of writing):

| Fact            | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Canvas          | 432/432 are `viewBox="0 0 16 16"` with `width`/`height` 16                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Palette         | 35 tokens in `scripts/palettes.ts` `basePalette` (34 unique hex values; `white` shares `#BEBED1` with `grayFolderAlt`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Colour economy  | 133 files use 1 colour, 252 use 2, 29 use 3, 12 use 4, 5 use 5, 1 use 12. More than 3 is a review flag, not a hard limit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Path economy    | 111 files use 1 path, 216 use 2, 103 use 3–8, 1 uses 17 (`tools/jenkins.svg`), 1 uses no paths (`languages/julia.svg` uses 3 circles). More than 3 is a review flag, not a hard limit (legitimate brand marks may exceed it)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Strokes         | Every painted explicit stroke is **1.5px** except `nuxt.svg` (2), `gleam.svg` / `folder_gleam*.svg` smile (0.75), `graphql.svg` / `folder_graphql*.svg` inner triangle (1.1), `renovate.svg` visible glyph outline 1.0 in the 24-grid (scaled ~0.56 ≈ 0.56px effective) `folder_renovate*.svg` visible glyph outline 1.8 in the 24-grid (scaled 0.32 ≈ 0.58px effective), and `bazel.svg` rounded-corner joins stroke-width 3.5 in the 32-grid (scaled 0.444 ≈ 1.56px effective), and `loki.svg` same-colour outline stroke-width 1.2 in the 48-grid (scaled 0.259 ≈ 0.31px effective). `folder_game.svg`'s mask uses `stroke-width` 73 in Phosphor's 256-grid (construction-only, excluded from paint scans). Filled icons carry equivalent weight in geometry (e.g. `json.svg` brace arms are 1.5px filled shapes) |
| Non-palette hex | `tools/wally/wally.svg` / `tools/wally/lock.svg` (4 hexes each), `tools/jenkins.svg` (12 hexes), `tools/nginx.svg` / `folders/nginx.svg` / `folders/nginxOpen.svg` (2 hexes each) and `tools/opentelemetry.svg` (2 hexes) — see exceptions                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Literal colours | `black` / `white` appear in 11 painted files (plus mask/clip construction internals). They are **not** remapped across variants — use only deliberately                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

## 2. Icon families

### 2.1 Letter badges (squircle + knocked-out letters)

Solid rounded square (x2–14, y2–14, radius ≈2) with letterforms knocked out
as negative space in a single path (`typescript.svg`, `javascript.svg`).
Use **only** when the product mark is itself letter-based. This mirrors
VS Code's own Modern Icons theme, which keeps full-canvas tiles with
transparent lettering for JS/TS.

### 2.2 Bare glyphs / mascots

No container; the copied or drawn glyph fills a ~13–14px optical box centred
on the 16px canvas (`luau.svg`, `biome.svg`, `git.svg`). Most product marks
belong here.

### 2.3 Duotone data glyphs

Primary token + secondary token at reduced opacity (`json.svg` dots at 0.8).

### 2.4 Folders

Charmed folder body (`*<Colour>Folder`, opacity 0.8) + glyph on the front
face, lower-right, deliberately **bleeding past the right/bottom edge**.
Closed/open pairs share the identical glyph path — only the body changes.
Never redraw a glyph for the open state.

#### Technique: mask-cutting the folder around the glyph (`folder_game` specimen)

Hand-drawing the body's swoop to follow a glyph's contour drifts (measured
on early `folder_game` candidates: ~1px gap at the dome top widening to
~3px at the right shoulder). The guaranteed construction used for
`folder_game` instead derives the cut from the glyph path itself:

1. **Silhouette first.** Take the folder's existing closed body path and
   replace its swoop segment with the straight right edge (`V13H5`),
   giving the full folder silhouette `F` (outer contour only).
2. **Place the glyph** in the front-right glyph box with a uniform
   transform (Phosphor `game-controller-fill`, MIT:
   `translate(6.69 6.19) scale(0.0356)`, recoloured to the `*FolderAlt`
   token). Glyph must bleed past the right/bottom edges per house grammar.
3. **Cut mask.** `mask#game-cut` (`maskUnits="userSpaceOnUse"`, 16×16):
   white rect, then the glyph path filled **and stroked black**
   (`stroke-width: 73` in Phosphor's 256-grid = 2.6px at 16px, i.e. 1.3px
   expansion per side, round joins). Applying this mask to the silhouette
   body leaves a cut whose edge is the renderer's own stroke offset of
   the glyph contour — parallel to the glyph everywhere it crosses the
   body, with a constant gap. No hand-approximated cubic can drift.
4. **Button holes included.** Draw the glyph's button/handle subpaths a
   second time, filled+stroked black with the same width, on top of the
   mask's glyph shape. Without this, body colour shows through the
   glyph's holes (the v6 defect: purple d-pad centre). With it, holes
   show the background, like the tag hole in `folder_types`.
5. **Glyph on top, unmasked**, same transform/path in closed and open.
6. **Open variant: apply the same mask to the uncut open frame.** Start
   from the uncut `icons/_folder_open.svg` stroke path (translated up 1px
   to match colored folder bodies, opacity 0.8, body token stroke-width
   1.5), wrap it in an outer `<g mask="url(#...)">` (so mask and glyph
   share coordinates), and keep the identical glyph on top. Do not reuse
   a pre-cut C-frame open body (`docsOpen`/old `gameOpen` path): the uncut
   frame + mask produces the same glyph-clearance carve as the closed
   silhouette (`game`, `jest`, `proto`). Closed/open glyph elements must
   stay byte-identical; only bodies differ. (`docsOpen` has no glyph mask;
   its closed body contour already matches its generic open bar, so it
   stays unmasked.)

Notes: mask/defs internals are excluded from paint scans in
`scripts/check-icons.ts` (construction, not colour); expect one `id`
warning per masked file (`game-cut`, `jest-cut`, `proto-cut`, `renovate-cut` —
duplicated across the closed/open pair is fine, like existing clip ids). Masks render
in Chromium-based editors (VS Code and forks); for non-Chromium native
renderers that may skip SVG masks, bake the resulting cut contour back
into the body path instead.

### 2.5 Variant grammar

`-config`, `-lock`, `-def`, `test-*` are the same base glyph plus a small
satellite mark. Prefer new associations over new base glyphs for variants.

## 3. Brand fidelity decision order

Before drawing, write a short brief: fidelity mode (**reproduce** exact
mark, **adapt** to Charmed's 16px grammar, **invent** where no reference
exists), authoritative source + licence, exact trigger(s), false-positive
risk, neighbour weight target and 16px risk. Then apply the order below:

1. **Copy the authoritative mark** (official asset, or Simple Icons' CC0 drawing
   derived from it), uniform scale/translate into the optical box, recolour
   every fill/stroke to the nearest `basePalette` token. (Recolouring is the
   theme adaptation: exact brand hex would break Light/Soft/Warm remapping
   in `scripts/generate.ts`.)
2. **Test at actual 16px** on light and dark backgrounds, beside neighbours
   (see §5). A faithful mark that survives is kept even if small details drop —
   readability and recognizability are different things.
3. **Optical correction only** if verbatim fails: enlarge the fit, or thicken
   strokes to the house 1.5px standard, without distorting proportions.
4. **Simplified redraw** only if verbatim still fails legibility at 16px.
   Record it as a documented exception (§6). Precedent: Material Design's
   pixel-perfect guidance and Catppuccin Icons' hand-simplified 16px marks.
5. **Letter badge** only if the official mark is letter-based (§2.1), or as a
   documented exception when no pictorial mark survives at 16px.

Recognizability in use always includes the adjacent filename label
(`biome.json`, `query.graphql`); judge the glyph in that context, not alone.

## 4. Production rules

1. Canvas `16×16`, root `fill="none"`. Assets live in semantic slices
   under `icons/` (`folders`, `meta`, `generic`, `languages`, `frameworks`,
   `tools`, `platforms`, `data`, `test`), max three folder levels deep;
   folder names are single-word or camelCase with no `-`/`_`. **No new icon
   asset filename may contain `-`** — use single-word or camelCase names;
   legacy hyphenated assets (`icons/meta/code-of-conduct.svg`,
   `icons/platforms/visual-studio.svg`, `icons/tools/drizzle-orm.svg`) stay
   until individually migrated. Registry keys stay kebab-case public API and
   are mapped to asset paths in `src/entities/catalog/manifest.ts` — never
   derive keys by splitting paths on hyphens. Folder pairs live in
   `icons/folders/` (`game.svg` +
   `gameOpen.svg` for keys `folder_game` / `folder_game_open`).
2. Colours: palette tokens only. Need a new hue? Add the token to
   `scripts/palettes.ts` first — all 4 variants then update automatically.
   Every fill/stroke must be a `basePalette` hex or generation will not
   recolour it for Light/Soft/Warm.
3. Strokes: **1.5px**, round caps/joins (`stroke-linecap`/`stroke-linejoin="round"`).
   Deviations must be justified in review (existing painted exceptions:
   `nuxt` 2px, `gleam` smile 0.75px, `graphql` inner triangle 1.1px; the
   `folder_game` mask stroke-width 73 is construction-only).
4. Geometry: snap key edges/subpaths to whole or half pixels where the design
   allows (blurry half-pixel edges are the main 16px defect). Keep counters
   and gaps ≥ ~1px.
5. Register associations in `src/entities/catalog/fileIcons.ts` /
   `folderIcons.ts` (`/// keep-sorted`) and asset paths in
   `src/entities/catalog/manifest.ts`; run `bun run check-duplicates`,
   `bun run check-icons`, `bun run check-architecture`, `bun run check-packs`,
   `bun run generate`, and `bun run typecheck`. Packs and custom icons follow
   `docs/packs.md`.
6. The association engine supports exact filenames, extensions, and
   languageIds only — no globs, paths, or project context. Do not promise
   path-aware icons (e.g. `pages/**/*.vue`) without engine work first, and
   treat generic suffixes (`*.service.ts`) as false-positive risks outside
   their framework.

## 5. Visual review (mandatory gate)

No icon is accepted on numbers alone. Before registering:

1. Render the candidate at **actual 16px** (plus the 12/16/20/24/32px
   ladder) on light **and** dark backgrounds; include a squint/blur check
   for optical mass.
2. Compare beside its real neighbours (same family/row it will sit in),
   matching ink weight — tiles ~12px, bare glyphs ~13.5px; never oversized.
3. Run the failure-detector checklist and record pixel-grounded reasons,
   not intentions: renders at all sizes, reads as its subject, mass/ink
   coverage (≈<16% at 64px reads thin, ≈>21% is safe — heuristic, not a
   score to optimise), 16px silhouette intact, one dominant Gestalt device,
   house stroke/geometry consistency, optical centring, contrast on dark.
4. Check in usage context (file tree with real filenames — simulated Zed +
   VS Code Dark/Light rows at 16px). Local artifacts live in the gitignored
   `preview/` folder (candidates, contact sheets, usage HTML). Tracked
   `assets/*.webp` sheets from `bun run preview` / `scripts/previewSplit.ts`
   are 32px release/README artifacts, not the 16px gate.
5. A fresh second pass on the rendered artifact (not the path code) is
   required. Cap revisions at **3 fix iterations** per candidate; if it
   still fails, change the concept/fidelity mode rather than micro-tweak.
6. The **human maintainer picks the winner**. Rubric scores are advisory —
   they catch failures better than they rank winners — and never
   auto-promote. Only then implement and commit.

## 6. Exceptions registry

Rows are grouped by asset slice/folder under `icons/`, matching the semantic asset layout; file+folder pairs that share one design are split between the relevant slices.

### folders/

| Icon                            | Exception                                                                                                  | Reason                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `folder_caddy*.svg`             | seafoamFolder body + seafoamFolderAlt lock glyph, mask-cut                                                 | Caddy folder pair: Charmed generic lock glyph (same shape as Caddy file icon) on seafoamFolder body, closed silhouette mask-cut + open uncut frame with same mask; folder name `caddy`. Inspired by Catppuccin folder_caddy reference.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `folder_docker*.svg`            | tealFolder body + tealFolderAlt 2026 Moby whale glyph, mask-cut                                            | Docker folder pair reuses the new 2026 Moby glyph on tealFolder/tealFolderAlt bodies with closed mask-cut + open uncut frame masked with same cut; folder names `docker`, `dockerfile`, `dockercompose`; preview-gated 2026-12-18.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `folder_game*.svg`              | Controller glyph from Phosphor (MIT)                                                                       | Glyph is Phosphor `game-controller-fill` recoloured to `purpleFolderAlt` on the existing folder bodies; closed uses a mask-cut silhouette (controller path stroked outward as mask, button holes included in mask, so the cut follows the glyph contour exactly); open applies the same mask to the uncut `_folder_open` stroke frame, with the identical glyph on top                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `folder_helm*.svg`              | tealFolder body + tealFolderAlt MDI wheel glyph, mask-cut                                                  | Helm folder pair: exact MDI ship’s-wheel glyph on tealFolder body, closed silhouette mask-cut + open uncut frame with same mask; folder name `helm`. Inspired by Material folder-helm reference.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `folder_jest*.svg`              | Full redrawn Jest glyph reused on folder pair; mask-cut closed/open                                        | Folder pair uses the exact same full glyph on `redFolder`/`redFolderAlt` bodies — closed mask-cut silhouette, open uncut `_folder_open` stroke frame masked with the same glyph clearance, identical glyph across both                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `folder_<lang>*.svg` (22 more)  | Existing language/tool/data glyph on Charmed mask-cut folder bodies                                        | Second exact-name language batch: css, html, scss, astro, binary, cmake, csv, docker, git, godot, hcl, ini (config gear for ini/editorconfig/properties), prisma, react, svelte, terraform, text, toml, vue, workflow, xml, yaml. Same mask-cut grammar/geometry as the 34 language pairs; astro uses purpleFolder + white/purpleFolderAlt, multicolour marks stay original on grayFolder, react folder glyph uses house 1.5px stroke; semantic folders styles/page/bin/config/json/svg/database stay while exact css/html/scss/workflow names moved to dedicated pairs; `binary` and `ini` provide dedicated pairs for binary/config language ids; language aliases registered (dockerfile/dockercompose, gdscript, javascriptreact, tf, plaintext, workflows/github-actions-workflow, tsv/psv, sass, ini/editorconfig/properties/spring-boot-properties). Preview-gated 2026-12-18. |
| `folder_<lang>*.svg` (34 pairs) | Existing `languages/*.svg` glyph on Charmed mask-cut folder bodies                                         | Exact-name language folder pairs for assembly, c, clojure, cpp, cs, dart, fortran, gleam, go, graphql, groovy, java, julia, kotlin, latex, liquid, lua, makefile, markdown, nim, nix, objc, odin, pcss, perl, php, powershell, python, ruby, rust, scala, shell, swift, zig. Body uses matching `*Folder` token; monochrome glyphs recoloured to `*FolderAlt`; multicolour glyphs (clojure, julia, kotlin, makefile, nix, python) keep original palette colours on `grayFolder`; gleam keeps original pink on `magentaFolder`; shell keeps original green on `seafoamFolder`. Glyph box max 8.6px, bottom-aligned at y=14, centre x=11.15, 0.9px cut halo matching existing folder badges. Closed silhouette mask-cut + open uncut `_folder_open` frame masked with same cut; identical glyph across both; folder name equals exact language key. Preview-gated 2026-12-18.           |
| `folder_nginx*.svg`             | grayFolder body + exact rounded hex NGINX glyph; 2 non-palette hexes per file                              | NGINX folder pair: exact rounded C-family hex glyph (original #019639/#FFFFFF preserved Wally-style) on neutral grayFolder body (proto precedent), closed mask-cut + open uncut frame with same mask; folder name `nginx`; hex exceptions documented.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `folder_proto*.svg`             | Full 4-colour protobuf glyph reused on grayFolder; mask-cut closed/open                                    | Folder pair reuses the exact full 4-colour glyph (scaled 0.68) on `grayFolder` bodies: closed uses a mask-cut silhouette that also cuts the central hole (no body diamond showing through the chevron gap); open applies the same mask to the uncut `_folder_open` stroke frame; identical glyph in both                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `folder_renovate*.svg`          | Full R5 paint-roller glyph reused on folder pair; visible glyph outline 1.8 in 24-grid (~0.58px effective) | Catppuccin has a `folder_renovate`/`folder_renovate_open` reference; adapted to Charmed folder grammar: blueFolder / blueFolderAlt bodies, exact R5 Simple Icons paint-roller glyph (same as file icon) bleeding lower-right, closed silhouette mask-cut, open uncut `_folder_open` frame masked with the same glyph cut; identical glyph across both. Preview-gated 2026-12-18 (RF3 blueFolder chosen; RF1 teal full and RF2 teal simplified rejected). Folder names `renovate`, `.renovate`.                                                                                                                                                                                                                                                                                                                                                                                        |

### frameworks/

| Icon            | Exception                                                                                  | Reason                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `kubb.svg`      | Code-sign simplification (no vector source)                                                | Official Kubb mascot is a raster PNG only (no Simple Icons entry, checked); orange rounded square with `</>` strokes at house 1.5px chosen over mascot-head simplifications for 16px legibility                                                                                                                                                                                                                                                                                                                                                         |
| `nest*.svg`     | Verbatim-fit official mark; per-role colour clones, suffix branding by maintainer decision | Base `nest.svg` verbatim official cat (Simple Icons drawing), 14.5px fit; brand `#E0234E` → `red` token. Each listed Nest role suffix maps to a `nest/<role>.svg` clone (registry key `nest-<role>`) recoloured to a distinct palette token (Material Nest pack precedent: controller blue, service yellow, guard green, pipe seafoam, persistence roles blue, const gray, etc.) — accepting false positives in Angular/generic codebases. `*.config.ts` stays generic `config` and `*.spec.ts`/`*.e2e-spec.ts` stay test icons (pre-existing mappings) |
| `nitro.svg`     | Single-token adaptation of a gradient mark                                                 | Verbatim official swirl-N shape (clipped to fitted box); 3-stop gradient mapped to the single `magenta` token so variants remap. No Simple Icons path exists yet (upstream request #15196)                                                                                                                                                                                                                                                                                                                                                              |
| `nuxt.svg`      | Stroke 2px                                                                                 | Weight outlier, retained                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `shadcn.svg`    | House-stroke redraw (1.5px gray slashes)                                                   | Verbatim mono-white mark (`white` token `#BEBED1`) washes out on light backgrounds in Base. Bar centrelines redrawn as 1.5px round-cap strokes in the `gray` token, visible on dark and light in every variant                                                                                                                                                                                                                                                                                                                                          |
| `storybook.svg` | Original Charmed custom icon retained                                                      | Original magenta book+bookmark design restored after 16px comparison (official S-book evaluated and rejected by maintainer in favour of the original custom glyph). `histoire.config.*` intentionally **not** mapped here — Histoire is a separate product; it falls back to the generic config icon                                                                                                                                                                                                                                                    |

### languages/

| Icon          | Exception                                                                  | Reason                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `clojure.svg` | Verbatim-fit official mark; 3 brand colours mapped to palette tokens       | Official interlocking-circles/lambda mark fitted verbatim at 13.5px, baked into the 16-grid (no transform wrapper); brand colours map exactly to `blue`/`green`/`blueFolderAlt` tokens so variants remap. A chunky redraw with thickened ring/lambda cuts was evaluated at true 16px and rejected by the maintainer in favour of the verbatim art (preview 2026-12-15)                                                                                                                                                        |
| `gleam.svg`   | Stroke 0.75px                                                              | Micro-detail (smile) below house stroke                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `graphql.svg` | Simplified redraw, not verbatim official hexagraph                         | Verbatim hexagraph fails 16px: inner triangle lines are sub-pixel and wash out. Node-focused rebalance (original anchors are the node balls; connectors are secondary): outer hexagon at house 1.5px, inner triangle lighter at 1.1px (optical correction for crowded joins), nodes r1.6. Colour mapped Rhodamine `#E10098` → `magenta` token                                                                                                                                                                                 |
| `groovy.svg`  | Material stylized-G mark adapted; same-colour outline for optical weight   | Exact Material Icon Theme Groovy mark (MIT) single filled path recoloured to the `teal` token; a same-colour `stroke-width` 1.5 in the 32-grid, scaled 0.483 (~0.72px effective), thickens the thin script ribbon from ~21% to ~30% ink so it matches JVM neighbours (Java/Kotlin/Scala/Gradle). 14.5px optical height. Preview-gated 2026-12-18 (G5 bold chosen; classic star+script wordmark and Catppuccin-style stroke/outline variants rejected as too thin/knotty). No dedicated Groovy folder icon in upstream/themes. |
| `liquid.svg`  | Material drop adapted: filled silhouette with carved highlight             | Liquid has no official vector logo (Shopify Liquid docs ship a PNG-only water-drop site icon; issue #116 only asks for the shopify liquid file icon, no folder). Exact Material Icon Theme `liquid.svg` droplet (MIT) filled in the `blue` token, with an inner highlight arc carved out via a mask (no outline stroke); 14.5px optical height, matches neighbour ink weight. Preview-gated 2026-12-17 (filled + carved highlight chosen by maintainer over waves/droplet outlines).                                          |
| `objc.svg`    | Material thick-C adapted, orange token                                     | No Simple Icons/Devicon Objective-C drawing exists (404 both). Material Icon Theme's thick-C geometry recoloured to `orange` token, 13.5px fit. `.m` also serves MATLAB/Mathematica — mapped to ObjC per Material/vscode-icons precedent (VS Code defaults `.m` to Objective-C; remappable via associations)                                                                                                                                                                                                                  |
| `proto.svg`   | JetBrains 16×16 protobuf SVG adapted verbatim; palette tokens and 14px fit | Exact JetBrains protobuf icon paths (Apache-2.0 header, JetBrains s.r.o.; mirrored in `yx1126/vscode-ui` `resources/custom-icon/dark-icon/protobuf.svg`), fills mapped `#DB4437`→`red`, `#4285F4`→`blue`, `#0F9D58`→`green`, `#FFC107`→`yellow` and uniformly scaled 14/15 (`translate(0.533333 0.533333) scale(0.933333)`) so edges land on `x=1..15` (~14px optical width); original split-chevron paths untouched.                                                                                                         |

### tools/

| Icon                          | Exception                                                                                                                                                        | Reason                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bazel.svg`                   | Official Bazel faceted heart rounded with same-colour round joins; new `deepGreen` token                                                                         | Exact vscode-icons Bazel heart geometry (MIT, 6 diamond facets) rounded via same-colour `stroke-linejoin="round"` stroke-width 3.5 in the 32-grid (scaled 0.444 ≈ 1.56px effective, 14px optical box). Palette-mapped: `green`, `seafoam`, `seafoamFolder`, and new `deepGreen` (`#0F6B4A`) added to `basePalette` so all four facets stay proper green shades and remap through variants. Preview-gated 2026-12-18 (Rounded C rounding chosen; C3 deepGreen palette chosen over original Wally greens/current darkTeal/3-tone). No dedicated Bazel folder icon exists in upstream/themes.                                                                                                         |
| `biome.svg`                   | Baked 16-grid fit + small corner fillets (official mark otherwise verbatim)                                                                                      | Official swoosh baked into the 16-grid at a 14px optical box (no transform wrapper, house construction); apex and bottom-right corners filleted with small quadratic arcs (~0.9-1.1px radius at 16px) to match Charmed rounded terminals - the bottom-left corner is already an arc in the source drawing and every other segment is verbatim. A custom B-badge prototype was rejected after usage review in favour of the official swoosh (fidelity default, section 3)                                                                                                                                                                                                                           |
| `caddy.svg`                   | Simplified Charmed lock glyph, filled `green`                                                                                                                    | Official Caddy 2023 mark is a padlock with a link line through two nodes; the detailed official vector was rejected and the maintainer requested simplifying to the existing Charmed generic lock glyph (`generic/lock.svg`) filled with the `green` token (`#84D877`), dropping the ring/nodes. Exact `Caddyfile` mapping; scaled to 14.5px tall. Preview-gated 2026-12-18. Catppuccin folder_caddy reference; pair shipped as `folder_caddy*`.                                                                                                                                                                                                                                                   |
| `docker.svg`                  | Official 2026 Docker Moby whale symbol, no containers; filled `teal`                                                                                             | Updated 2026-12-18 to the official 2026 Docker rebrand Moby (rounded whale with curled spout, container stack removed) from the symbol path in Docker's `docker-library/docs` `docker/logo.svg` (same extraction at svgkit/rebrandlog). Exact path fitted to a 15×9.06px optical box (`translate(0.5 3.46) scale(0.011981)`), filled with the existing `teal` token (#5CBAFD) to preserve Docker's Charmed palette identity (new brand Base #6172FF not swapped; teal chosen over blue in preview 2026-12-18).                                                                                                                                                                                     |
| `gradle.svg`                  | Simplified redraw (elephant silhouette cleaned)                                                                                                                  | Verbatim official Gradlephant at 13.5px collapses to a scalloped blob. Enlarged geometry with sub-pixel eye/trunk micro-detail dropped; official gradient collapsed to the mono `seafoam` token (nitro precedent) so variants remap                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `helm.svg`                    | MDI helm ship’s wheel icon; simplified symbol-only Helm representation                                                                                           | Official Helm mark is wordmark + spiky rungs; maintainer rejected wordmark and selected the simple full ship’s wheel from Material Design Icons (`mdi:helm`, Apache-2.0), recoloured to `tealFolder` token (#30A6F9); scaled to a 14.5px optical width (bbox 14.5×12.7, ~30% ink) to visually match the workflow/Docker/neighbour visual box. Preview-gated 2026-12-18 (H6 chosen over official rungs-only H4/H5 and F7 wheel H7). Inspired by Material `folder-helm` reference (pair shipped as `folder_helm*`).                                                                                                                                                                                  |
| `jenkins.svg`                 | 12 non-palette brand hexes (`#1D1919 #231F20 #335061 #49728B #6D6B6D #81B0C4 #D33833 #DCD9D8 #EF3D3A #F0D6B7 #F7E4CD #FFF`); renders identically in all variants | Original official Jenkins butler + red circle + cup artwork from Devicon (`jenkins-original.svg`, MIT), Wally-style literal brand colours instead of palette remapping — preserves the recognizable multicolour mascot across all four themes. Uniformly scaled to 14.5px tall (`translate(0.75 0.75) scale(0.11328)`); 17 paths. Preview-gated 2026-12-18 (J1 full official logo chosen over butler bust and mono outline).                                                                                                                                                                                                                                                                       |
| `jest.svg`                    | Simplified redraw (filled jester hat)                                                                                                                            | Official Jest jester-hat mark (Simple Icons CC0 drawing / jestjs.io) collapses at 16px (thin hollow bells and narrow crown gaps). Redrawn as a ~13px filled crown with V-notch, three solid bells and 1.5px swoosh in the `red` token; brand `#C21325` maps to `red` so variants remap.                                                                                                                                                                                                                                                                                                                                                                                                            |
| `loki.svg`                    | Official Loki L mark; flat `orangeFolder`; same-colour outline stroke-width 1.2 in the 48-grid (~0.31px effective)                                               | Fresh official Grafana Labs Loki logo paths from `https://grafana.com/static/img/logos/logo-loki.svg` (48×56 viewBox, 14 segments: six slanted bars, 3×2 bottom grid, two horizontal bars), original yellow→orange gradients flattened to `orangeFolder` (#FD7334, matching Grafana/Prometheus neighbours), fitted 14.5px tall (`translate(1.7857 0.75) scale(0.258929)`). Same-colour outline stroke-width 1.2 in the 48-grid thickens the official 1.9-unit bars: exact path alone is only 19.6% ink at 16px; outline brings it to 28.8% matching Grafana/Tempo. Exact names `loki.yaml`, `loki.yml`. Preview-gated 2026-12-18 (L2 1.2 chosen over exact L1); old removed Loki asset not reused. |
| `maven.svg`                   | Verbatim-fit official mark; brand red mapped to `red` token                                                                                                      | Crossed-feathers mark (Simple Icons drawing), 13.5px fit; brand `#C71A36` → `red` token. Feather pair retained over the 2025 oak-leaf wordmark (standalone-mark precedent in Simple Icons/Devicon)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `moonwave.svg`                | Simplified redraw (chunky wave-M)                                                                                                                                | Verbatim official glyph (13.5×6.4px band) is half its toml neighbour's ink weight and collapses at 16px. Crests thickened into one chunky wave path matching toml weight                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `nginx.svg`                   | 2 non-palette brand hexes (`#019639`, `#FFFFFF`); renders identically in all variants                                                                            | Official NGINX hexagon+N glyph from vscode-icons (MIT) swapped into our rounded C-family hexagon container (`icons/languages/c/c.svg` outer hex path) and scaled (`translate(0.08625 -0.46675) scale(0.53)`); original brand `#019639` green + `#FFFFFF` N preserved Wally-style. 309-icon baseline; preview-gated 2026-12-18 (N4 rounded original colors chosen). Inspired by Catppuccin/vscode/Material folder references (pair shipped as `folder_nginx*`).                                                                                                                                                                                                                                     |
| `opentelemetry.svg` (otel)    | 2 non-palette brand hexes (`#425CC7`, `#F5A800`); renders identically in all variants                                                                            | Exact devicon OpenTelemetry telescope vector (MIT, 2 paths), original blue body + amber lens/handle preserved Wally-style; uniformly scaled (`translate(0.72 0.72) scale(0.1136)`) to a ~14px optical box. Preview-gated 2026-12-18 (O1 original colours chosen over palette-mapped O2/mono O3). Old removed `otel.svg` not reused. No dedicated folder icon in upstream/themes.                                                                                                                                                                                                                                                                                                                   |
| `prettier.svg`                | Simplified redraw (5 code-line bars)                                                                                                                             | Verbatim bar-stack mark renders as a faint P smudge at 16px (bars ~0.7px). Rows compressed to 5 house 1.5px bars in the 4 official accent tokens mapped to palette (seafoam/red/yellow/pink), matching eslint neighbour weight                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `prisma.svg`                  | Current faceted mark, 3-token mapping                                                                                                                            | Legacy outline prism collapses to a thin droplet at 16px. Current official faceted mark (presskit) fitted verbatim; brand cyan/red/yellow mapped to `teal`/`red`/`yellow` tokens so variants remap                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `prometheus.svg`              | Official Prometheus flame/bars/bowl extracted as a positive bare glyph; `orangeFolder` token                                                                     | Updated 2026-12-18 to remove the circular badge: the exact inner cutout geometry of the official CNCF / Simple Icons Prometheus disc (flame + two bars + bowl; parsed with `svgpathtools`) is used as a positive bare glyph, fitted 14.5px tall (10.2×14.5px) and filled `orangeFolder` (#FD7334). Matches the bare-glyph observability family (Grafana/Loki/Tempo) that the maintainer flagged the disc as breaking; brand #E6522C stays mapped to `orangeFolder` so variants remap. Preview-gated 2026-12-18 (bare torch chosen over keeping the circle).                                                                                                                                        |
| `renovate.svg`                | Simple Icons path; filled `teal` with same-colour outline for weight                                                                                             | Exact Simple Icons Renovate paint-roller path (CC0 drawing), single `teal` token; same-colour `stroke-width` 1.0 in the 24-grid, scaled ~0.564 (~0.56px effective), thickens the solid roller silhouette while keeping the paint squiggle lighter; medium stroke reduction (B) chosen 2026-12-18 over 1.5/1.2/0.8. 14.5px tall. Preview-gated 2026-12-18 (R5 chosen over the official circle badge R1/R2 and Catppuccin filled capsule R7/R8). Folder pair shipped as `folder_renovate`/`folder_renovate_open` (see below).                                                                                                                                                                        |
| `tempo.svg`                   | Official Grafana Tempo mark; flat `orangeFolder`                                                                                                                 | Fresh official Grafana Labs Tempo path from `https://grafana.com/static/assets/img/logos/grafana-tempo.svg` (single path: rounded top bar, two lower blocks, detached dots; original yellow→orange gradient flattened to `orangeFolder` #FD7334 matching Grafana/Prometheus), fitted 14.5×11.81px (`translate(0.75 2.0994) scale(0.118999)`), ink 28.8%. Exact names `tempo.yaml`, `tempo.yml`. Preview-gated 2026-12-18 (T1 exact chosen); old removed Tempo asset not reused.                                                                                                                                                                                                                    |
| `wally.svg`, `wally-lock.svg` | 4 non-palette hexes (`#F2C57E #AE3B3B #372118 #B46138`); render identically in all variants                                                                      | Mascot colours predate palette discipline                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

**Pull revisions (2026-12-15):** icons added by the parallel session were
audited at 16px. Kept revisions (maintainer-approved): gradle (exact
official artwork), objc (C hexagon in orange), shadcn (shrunk); prettier
retained as pulled (old multicolour stripes). All other proposed revisions
from that audit were discarded and the pulled versions restored. Kubb uses
the code-sign badge (official mascot is raster-only, no vector source).

Literal `black`/`white` details (e.g. `bun`, `gleam`, folder glyphs) are
accepted debt, flagged by the checker; new icons should prefer palette
tokens (`white` token is `#BEBED1`) so variants remap correctly.

## Provenance, tools, and AI assistance

- **Fork lineage:** this repository (`Lenghak/charmed.ico`) is a fork of
  [`littensy/charmed-icons`](https://github.com/littensy/charmed-icons), whose
  Marketplace/Open VSX releases ship under the `littensy` publisher. This fork
  publishes (once released) under the `lenghakhok` publisher as
  `lenghakhok.charmedico` (display name `charmed.ico`; VS Code extension
  names cannot contain dots) — it
  is not yet on Marketplace/Open VSX. Upstream
  Charmed Icons itself draws heavy inspiration from
  [Catppuccin Icons](https://github.com/catppuccin/vscode-icons) and the
  [Monospace Theme](https://github.com/keksiqc/monospace-theme) (see README
  credits). Additions committed here are this fork's work on top of that base.
- **Agent skills/tools used in this fork's workflow:**
  - _Icon Design_ skill by Jaksen Charles
    ([Jaksenc/icon-design](https://github.com/Jaksenc/icon-design), via Codrops
    Discover) — its `icon_tool.py` audit/gallery informed corpus audits; its
    host assumptions (stroke/`currentColor`, 16/24px families, no masks/defs
    in `check`/`gallery`) are **not** adopted over this document; Charmed
    rules above prevail.
  - _Logo Design Skill_ by Kaan Kızıltug
    ([kaankiziltug/logo-design-skill](https://github.com/kaankiziltug/logo-design-skill),
    via Codrops Discover) — only its `render_png.py` renderer was used to
    render candidates/contact sheets, plus concept-sheet / 16px-test /
    optical-centring principles for the extension logo. The logo workflow
    itself (256px brand marks) is out of scope for file icons.
  - Researched 2026-12-17 (cloned copies under `/tmp/opencode/iconskills/`,
    never vendored): _make-icons_ (chairs44 — fidelity modes, fresh second
    pass, construction maps; 24-grid defaults rejected), _icon-designer-skills_
    (Paldom — brief/draw/critique/export separation, ink-coverage heuristic,
    16px hard gate, 3-iteration cap, human gate; 1024px app-icon tile
    rejected), _icon-craft_ (instantX-research — 7 laws, style archetypes;
    24px/`currentColor` rejected), _custom-icons-skill_ (JKc66 — asset
    contract, pilot then set, validator + visual checklist),
    _icon-design-skill_ (Damond-Fung — style-scan vocabulary only),
    _generate-icons_ (sergiobanhos — style-sheet-first + sample proof +
    review catalog), and the Agent Skills standard
    (<https://agentskills.io/specification>). Full links in `AGENT.md` §7.
  - MCPMarket _Icon Designer_ (`icon-designer-1`, `willsigmon/sigstack`) —
    evaluated and **rejected**: upstream repository unavailable (404) and
    Apple app-icon/SF-Symbols scope does not match a VS Code file-icon theme.
- **AI generation disclosure:** icons added in this fork (Biome, GraphQL,
  Nitro, the retained Storybook adaptation, Nest base + role clones, Kubb,
  OpenAPI/Swagger, Clojure, Maven, Gradle, shadcn, Vitest, Jest, Prisma,
  Prometheus, Grafana, Protobuf, Liquid, Groovy, Jenkins, Renovate, Caddy, NGINX, Bazel, OpenTelemetry, Helm, Loki, Tempo, `folder_game`, `folder_renovate`, `folder_caddy`, `folder_nginx`, `folder_helm`, the 56 language-named folder pairs, and the association bundles), the
  semantic catalog slicing, manifest, pack/custom-icon engine, and backlog
  audits were generated with AI agent assistance — candidate SVGs drafted
  from official source artwork, recoloured to `basePalette` tokens, and
  iterated against rendered 16px light/dark usage previews. No AI-generated
  icon is committed before human visual approval through the §5 preview
  gate; rubric/linter scores are never treated as approval. Backlog and
  association audits (`docs/backlog.md`) were likewise AI-assisted (parallel
  subagent audits) and human-reviewed before adoption. Icons removed in
  `ab77cc5` (#20) and `5e1e667` were unapproved/withdrawn and are not shipped
  work, except Jest which was re-approved through the preview gate.

## 7. Validation split

| Layer                   | Tool                                                                                     | Catches                                                                                                                                                      |
| ----------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Design review           | This document + 16px renders in `preview/` (local, gitignored) + rubric checklist        | Legibility, weight, fidelity, family fit — **human/visual gate**; rubric is a failure detector, not a ranker                                                 |
| SVG structure & palette | `bun run check-icons` (`scripts/check/icons.ts`)                                         | Errors: bad viewBox, forbidden elements/external refs, non-palette hex, duplicate ids. Warnings: stroke ≠1.5, literal colours, >3 paths/colours, ids present |
| Architecture            | `bun run check-architecture` (`scripts/check/architecture.ts`)                           | Manifest ↔ disk parity, folder/file naming, depth limits                                                                                                     |
| Associations            | `bun run check-duplicates` (`scripts/duplicates.ts`)                                     | Duplicate language/extension/filename/folder associations                                                                                                    |
| Packs & custom icons    | `bun run check-packs` (`scripts/check/packs.ts`), `bun run test` (`tests/packs.test.ts`) | Built-in pack cycles/extends/icon refs; resolver priority and custom-icon behavior                                                                           |
| Theme generation        | `bun run generate` (`scripts/generate.ts`)                                               | Builds `dist/themes/*`, remaps palette tokens per variant; tracked `assets/*.webp` sheets via `bun run preview` / `scripts/previewSplit.ts` (release only)   |
| Types & build gates     | `bun run typecheck`, `bun run lint`, `bun run format:check`, `bun run build`             | Registry/defaults type safety, lint/format and extension build (all run in CI)                                                                               |
