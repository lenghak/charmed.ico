# Charmed icon design system

Source of truth for designing, reviewing, and validating icons in this fork.
Technical rules are enforced by `scripts/check/icons.ts`; this document covers
the design rules, measured baseline, and exceptions that a script cannot judge.

## 1. Measured baseline

Audited over all SVGs in `icons/` (251 files at time of writing):

| Fact            | Evidence                                                                                                                                                                                                                         |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Canvas          | 251/251 are `viewBox="0 0 16 16"` with `width`/`height` 16                                                                                                                                                                       |
| Palette         | 34 tokens in `scripts/palettes.ts` `basePalette` (33 unique hex values; `white` shares `#BEBED1` with `grayFolderAlt`)                                                                                                           |
| Colour economy  | 80 files use 1 colour, 147 use 2, 21 use 3. More is a review flag, not a hard limit                                                                                                                                              |
| Path economy    | Most files use 1–2 paths. More than 3 is a review flag, not a hard limit (legitimate brand marks may exceed it)                                                                                                                  |
| Strokes         | Every explicit stroke in the set is **1.5px** except `nuxt.svg` (2) and `gleam.svg`/`kubb.svg` smiles (0.75 micro-detail). Filled icons carry equivalent weight in geometry (e.g. `json.svg` brace arms are 1.5px filled shapes) |
| Non-palette hex | Only `wally.svg` / `wally-lock.svg` (4 hexes each — see exceptions)                                                                                                                                                              |
| Literal colours | `black` / `white` details exist (mascot faces, cutouts). They are **not** remapped across variants — use only deliberately                                                                                                       |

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
6. **Open variant: do not mask-cut the frame.** Use the original open
   body path unmasked with the identical glyph on top — the hollow then
   follows the folder outline (template behaviour, cf. `folder_types_open`),
   and the glyph overlaps the frame corner. Masking the frame inverts
   this layering and detaches the glyph (the v6-open defect).
   Closed/open glyph elements must stay byte-identical; only bodies differ.

Notes: mask/defs internals are excluded from paint scans in
`scripts/check-icons.ts` (construction, not colour); expect one `id`
warning per masked file (`game-cut`, duplicated across the closed/open
pair is fine — separate documents, like existing clip ids). Masks render
in Chromium-based editors (VS Code and forks); for non-Chromium native
renderers that may skip SVG masks, bake the resulting cut contour back
into the body path instead. Generator: `preview/make-folder-game-v6.py`
(silhouette + mask) and `preview/make-folder-game-v7.py` (button holes);
shipped files are `rev7-folder_game.svg` (closed) and the original-body
`rev-folder_game_open.svg` (open) from `preview/candidates/`.

### 2.5 Variant grammar

`-config`, `-lock`, `-def`, `test-*` are the same base glyph plus a small
satellite mark. Prefer new associations over new base glyphs for variants.

## 3. Brand fidelity decision order

For any real product/technology mark, apply in order:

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

1. Canvas `16×16`, root `fill="none"`, file grouped by folder with no
   hyphens in the filename — every hyphen of the registry key is a folder
   level (`icons/nest/controller.svg` for key `nest-controller`); single-word
   icons stay flat at `icons/<name>.svg`; `folder_<name>.svg` +
   `folder_<name>_open.svg` stay at the root for folders.
2. Colours: palette tokens only. Need a new hue? Add the token to
   `scripts/palettes.ts` first — all 4 variants then update automatically.
   Every fill/stroke must be a `basePalette` hex or generation will not
   recolour it for Light/Soft/Warm.
3. Strokes: **1.5px**, round caps/joins (`stroke-linecap`/`stroke-linejoin="round"`).
   Deviations must be justified in review (existing: `nuxt` 2px, `gleam`/`kubb` smiles 0.75px).
4. Geometry: snap key edges/subpaths to whole or half pixels where the design
   allows (blurry half-pixel edges are the main 16px defect). Keep counters
   and gaps ≥ ~1px.
5. Register in `src/defaults/file/icons.ts` / `folder/icons.ts`
   (`/// keep-sorted`), run `bun run check-duplicates`, `bun run check-icons`,
   `bun run generate`, and `bun run typecheck`.
6. The association engine supports exact filenames, extensions, and
   languageIds only — no globs, paths, or project context. Do not promise
   path-aware icons (e.g. `pages/**/*.vue`) without engine work first, and
   treat generic suffixes (`*.service.ts`) as false-positive risks outside
   their framework.

## 5. Visual review (mandatory gate)

No icon is accepted on numbers alone. Before registering:

1. Render the candidate at **actual 16px** on light **and** dark backgrounds.
2. Compare beside its real neighbours (same family/row it will sit in).
3. Check in usage context (file tree with real filenames) — see the local,
   gitignored `preview/` workflow (`preview/index.html` +
   `preview/generate-usage-preview.py`, contact sheets via
   `preview/upscale-contact-sheet.py`). Pick a winner visually first;
   only then implement and commit.

## 6. Exceptions registry

| Icon                                                     | Exception                                                                                            | Reason                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `wally.svg`, `wally-lock.svg`                            | 4 non-palette hexes (`#F2C57E #AE3B3B #372118 #B46138`); render identically in all variants          | Mascot colours predate palette discipline                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `gleam.svg`                                              | Stroke 0.75px                                                                                        | Micro-detail (smile) below house stroke                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `groovy.svg`                                             | Simplified redraw (star only, script wordmark dropped)                                               | Verbatim official mark (flattened star + script) collapses to a horizontal sliver at 16px. Star redrawn at rebalanced proportions with a darkTeal outline echoing the official black stroke. `Jenkinsfile` mapped here interim until a Jenkins brand lands                                                                                                                                                                                                                                                                                              |
| `clojure.svg`                                            | Verbatim-fit official mark; 3 brand colours mapped to palette tokens                                 | Official interlocking-circles/lambda mark fitted verbatim at 13.5px, baked into the 16-grid (no transform wrapper); brand colours map exactly to `blue`/`green`/`blueFolderAlt` tokens so variants remap. A chunky redraw with thickened ring/lambda cuts was evaluated at true 16px and rejected by the maintainer in favour of the verbatim art (preview 2026-12-15)                                                                                                                                                                                  |
| `gradle.svg`                                             | Simplified redraw (elephant silhouette cleaned)                                                      | Verbatim official Gradlephant at 13.5px collapses to a scalloped blob. Enlarged geometry with sub-pixel eye/trunk micro-detail dropped; official gradient collapsed to the mono `seafoam` token (nitro precedent) so variants remap                                                                                                                                                                                                                                                                                                                     |
| `maven.svg`                                              | Verbatim-fit official mark; brand red mapped to `red` token                                          | Crossed-feathers mark (Simple Icons drawing), 13.5px fit; brand `#C71A36` → `red` token. Feather pair retained over the 2025 oak-leaf wordmark (standalone-mark precedent in Simple Icons/Devicon)                                                                                                                                                                                                                                                                                                                                                      |
| `shadcn.svg`                                             | House-stroke redraw (1.5px gray slashes)                                                             | Verbatim mono-white mark (`white` token `#BEBED1`) washes out on light backgrounds in Base. Bar centrelines redrawn as 1.5px round-cap strokes in the `gray` token, visible on dark and light in every variant                                                                                                                                                                                                                                                                                                                                          |
| `prisma.svg`                                             | Current faceted mark, 3-token mapping                                                                | Legacy outline prism collapses to a thin droplet at 16px. Current official faceted mark (presskit) fitted verbatim; brand cyan/red/yellow mapped to `teal`/`red`/`yellow` tokens so variants remap                                                                                                                                                                                                                                                                                                                                                      |
| `tanstack.svg`                                           | Verbatim-fit current mark; gradient collapsed to `red` token                                         | Oval+palm mark (Simple Icons drawing), 13.5px fit; favicon gradient mapped to the single `red` token so variants remap. Umbrella icon for `routeTree.gen.ts` only — per-product TanStack icons rejected (backlog §5)                                                                                                                                                                                                                                                                                                                                    |
| `prometheus.svg`                                         | Verbatim-fit official mark; brand orange mapped to `orangeFolder` token                              | Disc+flame mark (Simple Icons drawing), 13.5px fit; brand `#E6522C` → `orangeFolder` token so variants remap                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `helm.svg`                                               | Simplified redraw (wheel only, lettering dropped)                                                    | Verbatim official lockup (wheel arcs + HELM lettering) collapses to a pixel blob at 16px. Ring completed with the six official handle angles as 1.5px spokes and a filled hub (groovy/kubb simplification precedent)                                                                                                                                                                                                                                                                                                                                    |
| `renovate.svg`                                           | Letter badge (R squircle) — last-resort exception                                                    | Verbatim current roller mark collapses to diagonal specks at 16px (drips/frame sub-pixel). House squircle with knocked-out R in `tealFolder` token; pictorial fails §3 legibility despite badge being step 5                                                                                                                                                                                                                                                                                                                                            |
| `otel.svg`                                               | Simplified redraw (telescope bar + cap + dot)                                                        | Verbatim official telescope collapses to diagonal specks at 16px (tube gap and ring hole sub-pixel). Tube merged to one thick diagonal bar, NE rod as detached cap, ring filled to a solid dot, tripod dropped; amber/blue mapped to `yellowFolder`/`blueFolder` tokens (prometheus folder-token precedent)                                                                                                                                                                                                                                             |
| `jenkins.svg`                                            | Simplified redraw (mascot bust crop)                                                                 | Verbatim official outline mark washes out at 16px (face line-work sub-pixel). Mascot head redrawn with filled shapes: peach face, darkTeal hair/suit outline, red bow tie; smile/nose/ears dropped as sub-pixel (kubb/groovy simplification precedent)                                                                                                                                                                                                                                                                                                  |
| `nginx.svg`                                              | Simplified redraw (hex + house-stroke N)                                                             | Verbatim official hex+N knockout: N stems ~0.9px break into speckles and render as editor background, not white. Hex kept, N redrawn as a 1.5px `white`-token stroke (helm/groovy simplification precedent)                                                                                                                                                                                                                                                                                                                                             |
| `caddy.svg`                                              | Simplified redraw (ring + enlarged padlock)                                                          | Verbatim official ring+padlock collapses to a blue scribble at 16px. Ring/link/nodes kept in `tealFolder`, padlock enlarged in `seafoamFolder` (groovy/helm simplification precedent)                                                                                                                                                                                                                                                                                                                                                                   |
| `loki.svg`                                               | Simplified redraw (chunky woven-L bars)                                                              | Verbatim official 14-bar mark renders sub-pixel (~0.5px bars) at 16px. Stem bars merged to 3 chunky 2px slanted bars keeping the woven-L silhouette, squares and foot (kubb/groovy simplification precedent)                                                                                                                                                                                                                                                                                                                                            |
| `pug.svg`                                                | Simplified mascot redraw (dog face)                                                                  | Verbatim official pug-dog mark collapses to a bell-shaped smudge at 16px (eye/muzzle knockouts sub-pixel). Face redrawn chunky with peach face and darkRed ears/features at house weight (jenkins/kubb mascot precedent)                                                                                                                                                                                                                                                                                                                                |
| `stylus.svg`                                             | Letter badge (S squircle) — last-resort exception                                                    | Verbatim script wordmark collapses to a green scribble strip at 16px (~2px per letter, counters sub-pixel). House squircle in `green` token with knocked-out S matching the css neighbour tile weight (renovate badge precedent)                                                                                                                                                                                                                                                                                                                        |
| `liquid.svg`                                             | Verbatim-fit official mark; brand green mapped to `green` token                                      | Shopify bag mark (Simple Icons drawing), 13.5px fit. Liquid publishes no pictorial mark of its own, so the Shopify bag serves `.liquid` templates; brand `#7AB55C` → `green` token so variants remap                                                                                                                                                                                                                                                                                                                                                    |
| `objc.svg`                                               | Material thick-C adapted, orange token                                                               | No Simple Icons/Devicon Objective-C drawing exists (404 both). Material Icon Theme's thick-C geometry recoloured to `orange` token, 13.5px fit. `.m` also serves MATLAB/Mathematica — mapped to ObjC per Material/vscode-icons precedent (VS Code defaults `.m` to Objective-C; remappable via associations)                                                                                                                                                                                                                                            |
| `proto.svg`                                              | Simplified redraw (solid 3-facet hexagon)                                                            | Verbatim woven hexagon leaves a hollow diamond eye at 16px (half neighbour ink weight). Solid hexagon tiled by 3 facets meeting at centre (pbjs precedent); brand colours mapped to `orange`/`blue`/`seafoam` tokens so variants remap                                                                                                                                                                                                                                                                                                                  |
| `prettier.svg`                                           | Simplified redraw (5 code-line bars)                                                                 | Verbatim bar-stack mark renders as a faint P smudge at 16px (bars ~0.7px). Rows compressed to 5 house 1.5px bars in the 4 official accent tokens mapped to palette (seafoam/red/yellow/pink), matching eslint neighbour weight                                                                                                                                                                                                                                                                                                                          |
| `jest.svg` + `folder_jest*.svg`                          | Letter badge (J squircle) — exception; folder pair disc+J glyph                                      | Verbatim official circled-J collapses to a pink scribble at 16px (orbit dots sub-pixel, half neighbour ink weight). House tile with chunky knocked-out J in `red` token; folder pair on test folder bodies recoloured `redFolder` with disc+J front glyph                                                                                                                                                                                                                                                                                               |
| `bazel.svg`                                              | Verbatim-fit official mark; 4 brand greens collapsed to `seafoam` token                              | Official 7-facet mark (Simple Icons drawing), 12px fit; single-token collapse like nitro/gradle so variants remap and no navy-tip artefact from the darkest facet mapping                                                                                                                                                                                                                                                                                                                                                                               |
| `ant.svg`                                                | Simplified redraw (chunky anthill + ant)                                                             | Verbatim official mark is a wide 13.5×8px strip at ~⅓ neighbour ink weight (ant line-work sub-pixel). Triangle rebalanced taller with the ant knocked out as one chunky silhouette and merged leg strokes in `magenta` token (groovy/helm simplification precedent)                                                                                                                                                                                                                                                                                     |
| `sbt.svg`                                                | Disc glyph redraw (community de-facto mark)                                                          | Verbatim official wordmark is a wide 13.5×7.5px strip at ~⅓ neighbour ink weight. Chunky disc with three slots (Material/file-icons de-facto sbt glyph) redrawn at neighbour weight; `.sbt` moves from scala interim, `build.sc` (Mill) untouched                                                                                                                                                                                                                                                                                                       |
| `word/excel/powerpoint/access/onenote/visio/project.svg` | Official app glyphs adapted (Material/vscode-icons geometry), brand colours mapped to palette tokens | FULL-scope Office set (maintainer decision): doc+letter Word/Excel/PowerPoint, key Access, N-tile OneNote (custom, no source icon), V-node Visio and Gantt-bar Project tiles (custom, no source icon). Ownership moves: `.rtf`→Word, `.accdb`/`.mdb`→Access, LibreOffice `.odt`/`.ods`/`.odp`→Word/Excel/PowerPoint; `.csv`/`.sqlite`/`.txt` unchanged                                                                                                                                                                                                  |
| `moonwave.svg` + `folder_moonwave*.svg`                  | Simplified redraw (chunky wave-M)                                                                    | Verbatim official glyph (13.5×6.4px band) is half its toml neighbour's ink weight and collapses at 16px. Crests thickened into one chunky wave path matching toml weight; folder pair reuses the docs folder bodies with the same glyph knocked out of the front panel                                                                                                                                                                                                                                                                                  |
| `shader.svg`                                             | Generic glyph (banded triangle, not a brand mark)                                                    | No shader-language brand exists: Vulkan/OpenGL lockups are trademark-restricted wide slivers, WGSL's mark denotes WebGPU only. One generic banded-triangle glyph serves all shader extensions (Material/Catppuccin one-glyph precedent)                                                                                                                                                                                                                                                                                                                 |
| `nuxt.svg`                                               | Stroke 2px                                                                                           | Weight outlier, retained                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `graphql.svg`                                            | Simplified redraw, not verbatim official hexagraph                                                   | Verbatim hexagraph fails 16px: inner triangle lines are sub-pixel and wash out. Node-focused rebalance (original anchors are the node balls; connectors are secondary): outer hexagon at house 1.5px, inner triangle lighter at 1.1px (optical correction for crowded joins), nodes r1.6. Colour mapped Rhodamine `#E10098` → `magenta` token                                                                                                                                                                                                           |
| `biome.svg`                                              | (No exception — verbatim-fit official mark)                                                          | Procedure note: a custom B-badge prototype was rejected after usage review in favour of the official swoosh (fidelity default, §3)                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `nitro.svg`                                              | Single-token adaptation of a gradient mark                                                           | Verbatim official swirl-N shape (clipped to fitted box); 3-stop gradient mapped to the single `magenta` token so variants remap. No Simple Icons path exists yet (upstream request #15196)                                                                                                                                                                                                                                                                                                                                                              |
| `storybook.svg`                                          | Original Charmed custom icon retained                                                                | Original magenta book+bookmark design restored after 16px comparison (official S-book evaluated and rejected by maintainer in favour of the original custom glyph). `histoire.config.*` intentionally **not** mapped here — Histoire is a separate product; it falls back to the generic config icon                                                                                                                                                                                                                                                    |
| `kubb.svg`                                               | Code-sign simplification (no vector source)                                                          | Official Kubb mascot is a raster PNG only (no Simple Icons entry, checked); orange rounded square with `</>` strokes at house 1.5px chosen over mascot-head simplifications for 16px legibility                                                                                                                                                                                                                                                                                                                                                         |
| `nest*.svg`                                              | Verbatim-fit official mark; per-role colour clones, suffix branding by maintainer decision           | Base `nest.svg` verbatim official cat (Simple Icons drawing), 14.5px fit; brand `#E0234E` → `red` token. Each listed Nest role suffix maps to a `nest/<role>.svg` clone (registry key `nest-<role>`) recoloured to a distinct palette token (Material Nest pack precedent: controller blue, service yellow, guard green, pipe seafoam, persistence roles blue, const gray, etc.) — accepting false positives in Angular/generic codebases. `*.config.ts` stays generic `config` and `*.spec.ts`/`*.e2e-spec.ts` stay test icons (pre-existing mappings) |
| `folder_game*.svg`                                       | Controller glyph from Phosphor (MIT)                                                                 | Glyph is Phosphor `game-controller-fill` recoloured to `purpleFolderAlt` on the existing folder bodies; closed uses a mask-cut silhouette (controller path stroked outward as mask, button holes included in mask, so the cut follows the glyph contour exactly), open keeps the original frame body unmasked with the identical glyph on top                                                                                                                                                                                                           |

**Pull revisions (2026-12-15):** icons added by the parallel session were
audited at 16px. Kept revisions (maintainer-approved): gradle and jest
(exact official artwork; folder_jest uses the J glyph), objc (C hexagon
in orange), shadcn (shrunk); prettier retained as pulled (old multicolour
stripes) and renovate retained as pulled (blue R). All other proposed
revisions from that audit were discarded and the pulled versions restored.
Deferred — no authoritative single-colour source found in Simple Icons:
groovy, loki, proto, tempo (current icons retained pending
official-source research). Kubb uses the code-sign badge (official
mascot is raster-only, no vector source).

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
    Discover) — its `icon_tool.py` audit was used for corpus audits. Its host
    assumptions (stroke/`currentColor`, 16/24px families) are **not** adopted
    over this document; Charmed rules above prevail.
  - _Logo Design Skill_ by Kaan Kızıltug
    ([kaankiziltug/logo-design-skill](https://github.com/kaankiziltug/logo-design-skill),
    via Codrops Discover) — only its `render_png.py` renderer was used to
    render candidates/contact sheets. The logo workflow itself (256px brand
    marks) is out of scope for file icons.
  - MCPMarket _Icon Designer_ (`icon-designer-1`, `willsigmon/sigstack`) —
    evaluated and **rejected**: upstream repository unavailable (404) and
    Apple app-icon/SF-Symbols scope does not match a VS Code file-icon theme.
- **AI generation disclosure:** icons added in this fork (`biome`, `graphql`,
  `nitro`, the official `storybook` adaptation, and the association bundles)
  were generated with AI agent assistance — candidate SVGs drafted from
  official source artwork, recoloured to `basePalette` tokens, and iterated
  against rendered 16px light/dark usage previews. No AI-generated icon is
  committed before human visual approval through the §5 preview gate.
  Backlog/association audits (`docs/backlog.md`) were likewise AI-assisted
  (parallel subagent audits of the existing icon set) and human-reviewed
  before adoption.

## 7. Validation split

| Layer                   | Tool                                                 | Catches                                                                                                                                                      |
| ----------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Design review           | This document + `preview/` (local, gitignored)       | Legibility, weight, fidelity, family fit — **human/visual gate**                                                                                             |
| SVG structure & palette | `bun run check-icons` (`scripts/check/icons.ts`)     | Errors: bad viewBox, forbidden elements/external refs, non-palette hex, duplicate ids. Warnings: stroke ≠1.5, literal colours, >3 paths/colours, ids present |
| Associations            | `bun run check-duplicates` (`scripts/duplicates.ts`) | Duplicate language/extension/filename/folder associations                                                                                                    |
| Theme generation        | `bun run generate` (`scripts/generate.ts`)           | Builds `dist/themes/*`, remaps palette tokens per variant                                                                                                    |
| Types                   | `bun run typecheck`                                  | Defaults/registry type safety                                                                                                                                |
