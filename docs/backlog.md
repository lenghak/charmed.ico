# Expanded technology icon backlog

Audit of the proposed expansion (NestJS, Kubb, Spring/JVM, Vue/Nuxt,
TanStack, shadcn, observability, databases, DevOps, enterprise) against the
current repository: **768 manifest icons** (476 folder keys = 238 closed/open
pairs + 292 other keys including `_file`, `_folder`, `_folder_open`),
extension `lenghakhok.charmedico` v0.15.0.

Provenance: this repository is `Lenghak/charmed.ico`, a fork of
`littensy/charmed-icons` (see `docs/icondesign.md` §Provenance for fork
lineage, the agent skills used, and the AI-assistance disclosure). This
audit was originally produced by parallel AI subagents against the icon
inventory and association engine, and was reconciled on 2026-12-17 with the
semantic catalog slicing, scoped icon packs/custom icons, the removal of
unapproved/withdrawn icons in `ab77cc5` (#20) and `5e1e667`, and the
re-approved Jest addition. Every tier below still requires the §5 visual
preview gate in `docs/icondesign.md` before implementation.

This replaces the raw ~297-candidate proposal with what is actually
implementable. Most candidates collapse to association-only changes or are
impossible in the current engine; only a short list needs new SVGs.

## 0. Engine constraints (decide everything below)

VS Code icon themes — and Charmed's defaults (`src/shared/types.ts`,
`src/shared/theme.ts`, flattened in `src/entities/catalog/fileIcons.ts` /
`folderIcons.ts`, with registry keys mapped to assets in
`src/entities/catalog/manifest.ts`) — support exactly four maps:
`languageIds`, `fileExtensions`, `fileNames`, `folderNames`. Scoped packs
and custom icons (`docs/packs.md`) add priority layers over the same four
maps; they do not add path matching.

- **No globs, regex, prefixes, paths, or content sniffing.** `use*.ts`,
  `components/**/*.vue`, `pages/**/*.vue`, `.github/workflows/*.yml` file
  coverage, Flyway `V1__*.sql`, and `tsconfig.*.json` are **impossible**
  (the last is worked around by enumerating 25 exact names).
- **Dotted extensions act as suffixes** (`spec.ts`, `d.ts`, `stories.ts`
  precedent), so `*.{role}.ts` is representable — but globally, unscoped to
  any project/framework.
- **Exact filenames override suffixes** (`drizzle.config.ts` name beats the
  generic `config.ts` extension). Brands therefore get exact config names;
  generic roles get suffixes. Never apply a brand glyph to a generic suffix.
- **Folder icons cost 2 SVGs** (closed + open, e.g. `game.svg` +
  `gameOpen.svg`); file icons cost 1. Folder pairs keep the identical glyph.
- New SVGs need a semantic-slice asset path + a `manifest.ts` entry +
  associations in `fileIcons.ts`/`folderIcons.ts` (keep-sorted) and must
  pass `bun run check-icons` (16×16, `basePalette` hexes only — see
  `docs/icondesign.md`), `check-architecture`, `check-duplicates`,
  `check-packs`, and `typecheck`. Framework-scoped mappings go in a pack
  (`src/features/packs/builtins`, `docs/packs.md`).

Classes used below: **A** already covered · **B** association-only via an
existing icon (0 new SVGs) · **C** new brand SVG · **D** new generic role
glyph · **E** impossible/no reliable trigger · **F** false-positive risk.

## 1. Shipped since the original audit

Do not re-add; these are already implemented and pushed.

- **Tier-0 associations:** Kotlin `languageId`; `.war`/`.ear` → `java`;
  `jvm.options`/`.jvmopts` → `config`; `mvnw`/`mvnw.cmd` → `maven`;
  `gradlew`/`gradlew.bat`/`gradle.properties` → `gradle`; `.mvn`/`gradle` →
  `folder_config`; `target` → `folder_dist`; `.jfr` → `binary`;
  `.vitepress` → `folder_docs`; `stores` → `folder_model`;
  `nuxt.config.{js,ts,mjs,cjs,mts,cts}`, `app.vue`, `error.vue`,
  `nitro.config.ts`; `devcontainer.json`; podman compose names;
  `dependabot.yml` → `workflow`; database dialect extensions (`.cql`,
  `.cypher`, `.aql`, `.bson`, `.rdb`, `.duckdb`, `.tsql`, `.pls`, `.ldif`);
  `.tofu`/`.tofuvars` → `terraform`; drizzle config `.mts/.cts/.mjs/.cjs`;
  config `.cts`/`.mts`; mock/fixture suffixes; tsconfig name enumerations;
  `.sbt`/`build.sbt` → `scala`; `libs.versions.toml` → `package-config`;
  `lombok.config` → `config`; `Jenkinsfile` → `jenkins` (brand shipped 2026-12-18, §1).
  `histoire.config.*` is intentionally **not** mapped (separate product —
  Storybook exception).
- **Tier-1 brand SVGs:** NestJS (base + role clones in the default-enabled
  `nest` pack), Kubb, OpenAPI/Swagger (one shared icon), Clojure, Maven,
  Gradle, shadcn, Vitest (config names moved off vite), Prisma, Prometheus,
  Grafana.
- **OS/distro + Winc folder pairs (2026-12-19):** 39 new folder pairs (78 SVGs) added on grayFolder mask-cut bodies with Simple Icons CC0 glyphs in palette tokens (all sharp corners filleted at 0.9px radius except Devuan restored pre-rounding, Artix 0.45px and Winc restored pre-rounding; Linux Tux restored to the original outline glyph with its solid outer-silhouette mask cutting the folder body behind hollow belly/face cutouts; Debian/elementary/Raspberry Pi line weights normalized to ~0.65px effective; CentOS uses the bold selfhst circle-snowflake badge; Windows bottom-right square path completed): `linux` (Tux), Ubuntu (also ubuntubudgie/ubuntustudio/edubuntu aliases), Debian, Fedora, Arch, Manjaro, Linux Mint, openSUSE, Gentoo, Kali, CentOS, Red Hat, Rocky, AlmaLinux, Pop!_OS, Deepin, EndeavourOS, CachyOS, Zorin, Void, Slackware, Solus, MX Linux, Alpine Linux, Artix, Devuan, elementary OS, Garuda Linux, Kubuntu, Lubuntu, NixOS, Qubes OS, Raspberry Pi OS, Tails, Ubuntu MATE, Xubuntu, macOS (Apple), Windows, and `.winc` (Winc editor W ribbon from winc.si); folder-name aliases include `archlinux`, `mint`, `suse`, `rhel`, `rockylinux`, `almalinux`, `pop-os`/`pop!_os`, `endeavour`, `cachy`, `zorin-os`, `voidlinux`, `win32`, `.wincs`, `alpinelinux`/`alpine-linux` (`alpine` remains Alpine.js), `artixlinux`, `elementaryos`, `garudalinux`/`garuda`, `nixos`/`nix-os`, `qubesos`/`qubes`, `raspberrypi`/`raspbian`, `tails`, `ubuntumate`/`ubuntu-mate`. Preview-gated 2026-12-19.
- **File-icon TODO completion (2026-12-19):** approved TODO icons: Deno (IconShelf `thesvg-color` ringless dino glyph in shared `ink` token; `deno.json`/`deno.jsonc`/`deno.lock`/`import_map.json`, `folder_deno` for `deno`/`.deno`); Deno ecosystem products Fresh (IconShelf `thesvg-color` multicolor lemon; `fresh.config.ts`/`fresh.gen.ts`, `folder_fresh` for `fresh`/`.fresh`/`islands`) and JSR (`jsr.json`/`jsr.jsonc`); `pnpm` (official two-colour mark via `pnpmYellow`/`ink`; `pnpm-lock.yaml`/`pnpm-workspace.yaml`/`.pnpmfile.cjs`); `gatsby` (`gatsby-config.{js,mjs,ts}`); `firebase` (`.firebaserc`); `flutter` (`.fvmrc`/`fvm_config.json`); `commitlint` (extracted `_^` portion of TheSVG commitlint mark, 13px box, orange with bold 1.5px round stroke); `commitizen` (VS Code Icons simplified mark, circle removed, filled blue with bold rounded corners, 13px box + 1.5px round stroke; `.czrc`, `.cz.json`/`cz.json`, `.cz.toml`/`cz.toml`, `.cz.yaml`/`cz.yaml`, `.cz.yml`/`cz.yml`); `esbuild` (extracted double chevrons from TheSVG esbuild mark, 14px fit with 0.75px rounded corners, yellow; `esbuild.{cjs,js,mjs,ts}`); `cspell` (MDI spellcheck A✓, 14.5px fit, green; `cspell.json`/`.cspell.json`); `husky` (Phosphor paw-print-fill in yellow; `.huskyrc*`); `ini` (reuses the YAML curly-bracket path in red + gray 2px key lines; `ini` languageId + `.ini`); `spring` (Phosphor Icons `leaf-fill` in green — clean rounded single-subpath leaf, no stroke, replaced the intricate Simple Icons leaf per maintainer review; `spring-boot-properties` + `spring-boot-properties-yaml` languageIds and application/boot/profile config filenames); `editorconfig` (IconShelf/File Icons filled-only mouse via `paper` token — `#FEFEFE` dark themes / `#999999` Light — plus filled-only `folder_editorconfig` pair for `editorconfig` folders); `env` (`.env` + `.env.*` + `env`/`envrc`; same gray cog as properties/generic config, replacing rejected `.ENV` wordmark, document-env and password attempts); `properties` (gray cog glyph reused from generic config); and `lest` (`lest.toml`); reused existing `ruby` for `Gemfile`/`Gemfile.lock` and `java` for `jvm.options`/`.jvmopts`/`lombok.config`. All previously held/disapproved file-icon TODOs are now resolved; `config` retains only generic config associations.
- **LPM (2026-12-21):** `tools/lpm.svg` uses the official Ember flame + open-crate mark from `emberpm.dev` — current branding of the Luau package manager formerly LPM/luaupm — traced from `ember.png` (flame + left/right crate panels; spark diamonds dropped), fitted 14.5px, mapped to new palette tokens `ember` (`#F23C1B`) + `emberDeep` (`#CC210D`) for the right crate panel; `lpm.lock` moved off the generic `package-lock` icon and `lpm.toml` off `package-config` so LPM files have their own icon; dedicated `folder_lpm` / `folder_lpm_open` pair on grayFolder bodies reuses the same glyph (8.6px tall, 0.9px mask halo) and maps folder names `.lpm` (removed from `config`) and `.ember`. Replaces the 2026-12-19 lpm.dev green box (wrong unrelated lpm.dev registry). Preview-gated 2026-12-21.
- **Fresh/GraphQL refinement + Stylus (2026-12-21):** `fresh.svg` and `folder_fresh*` restored to the original `thesvg-color:fresh` 5-path lemon artwork, restyled in Charmed palette (`yellow` rind, `yellowFolder` pulp, `peach` pith/highlight) with same-colour round stroke-width 6 in the 256-grid (~0.34px effective file, ~0.19px folder) to round joins and deepen contrast (F4 ellipse redraw reverted per maintainer); `graphql.svg` replaced with the exact official hexagraph (Simple Icons CC0, single filled path in `magenta`), folder pairs updated to match; new `stylus.svg` (Material S-swoosh in `green`, `stylus` languageId + `.styl`) shipped from the §2 removed subset; `folder_centos*` simplified to the purple snowflake glyph only (background circle removed, refitted 8.6px tall). Preview-gated 2026-12-21.
- **Examples + Moonwave folders restored (2026-12-21):** re-added modern Charmed mask-cut folder pairs from §2 — `folder_examples` / `folder_examples_open` on orangeFolder bodies with MDI lightbulb glyph in orangeFolderAlt (folder names `examples`, `example`; lightbulb switched in per maintainer review) and `folder_moonwave` / `folder_moonwave_open` on tealFolder bodies with existing `tools/moonwave.svg` wave-M glyph in tealFolderAlt (folder name `.moonwave` only). Preview-gated 2026-12-21.
- **Exercism folder (2026-12-21, #118):** `folder_exercism` / `folder_exercism_open` on purpleFolder bodies with official curly-brace face glyph (Simple Icons CC0) in `purpleFolderAlt`; exact folder name `exercism` only. Preview-gated 2026-12-21.
- **Exercism track icons (2026-12-21, #137):** `elixir.svg` (Simple Icons droplet in `purple`) + `folder_elixir*` pair (grayFolder + `purpleFolderAlt`); `elixir` languageId + `.ex`/`.exs`/`.eex`/`.heex`/`.leex`/`.livemd`. Erlang (#140) shipped as normal C-hex badge + normal E knockout in `red` (official bracket-e and lowercase prototypes fragment/read as target mush at 16px).
- **Exercism track icons batch 2 (2026-12-21, #131/#133/#134):** `coffeescript.svg` (Simple Icons cup in `orangeFolder`) + folder pair, `crystal.svg` (Simple Icons faceted gem in pinned `crystal` #4E4E4E + `paper` facet) + folder pair, `d.svg` (Simple Icons D in `red`) + folder pair; languageIds + `.coffee`/`.litcoffee`, `.cr`, `.d`/`.di`. Preview-gated 2026-12-21.
- **Exercism track icons batch 3 (2026-12-21, #135/#138/#144):** `delphi.svg` (VSCode Icons helmet-only extraction in `red`, circle disc removed) + folder pair, `elm.svg` (Simple Icons Elm grid in `tealFolder`, every corner quadratic-filleted trim 1.4 ≈0.85px) + folder pair, `fsharp.svg` (Simple Icons F# mark in `blue`, every corner quadratic-filleted trim 1.4) + folder pair; languageIds + `.pas`/`.dpr`/`.dpk`/`.dfm`/`.fmx`, `.elm`, `.fs`/`.fsi`/`.fsx`/`.fsscript`. Preview-gated 2026-12-21.
- **Exercism track icons batch 4 (2026-12-21, #146/#153/#156):** `haskell.svg` (Simple Icons lambda in `purple`, every polygon corner quadratic-filleted trim 1.4 ≈0.85px) + folder pair, `ocaml.svg` (Game Icons `camel` silhouette, CC BY 3.0, recoloured to `orangeFolder` — standalone camel-only glyph with badge tile removed per maintainer request) + folder pair, `purescript.svg` (Simple Icons mark in `ink`, every polygon corner quadratic-filleted trim 1.4, arcs preserved as cubics) + folder pair; languageIds + `.hs`/`.lhs`, `.ml`/`.mli`/`.mll`/`.mly`, `.purs`. Preview-gated 2026-12-21.
- **Exercism track icons batch 5 (2026-12-21, #158/#159/#162):** `r.svg` (Simple Icons R mark in `blue`, line corners quadratic-filleted trim 1.4 ≈0.85px preserving oval curves) + folder pair, `racket.svg` (Simple Icons curved Racket mark in `redFolder`) + folder pair, `red.svg` (Simple Icons Red all-polygon mark in `red`, every vertex quadratic-filleted trim 1.4 ≈0.85px) + folder pair; languageIds + `.r`/`.rscript`/`.rmd`, `.rkt`/`.rktl`/`.rktd`/`.scrbl`, `.red`/`.reds`. Preview-gated 2026-12-21.
- **Exercism track icons batch 6 (2026-12-21, #163/#155/#166):** `rescript.svg` (Simple Icons ReScript mark in `redFolder`, line corners quadratic-filleted trim 1.4 ≈0.85px) + folder pair, `prolog.svg` (Material Icon Theme MIT owl glyph in `orange`, line corners quadratic-filleted trim 1.4) + folder pair, `scheme.svg` (Material Icon Theme MIT lambda in `purple`, line corners quadratic-filleted trim 1.4) + folder pair; languageIds + `.res`/`.resi`, `.prolog`/`.pro`/`.yap` (`.pl` kept with Perl); `.scm`/`.ss`/`.sld`/`.sps`/`.sls`. Preview-gated 2026-12-21.
- **MoonScript + Moonrepo (2026-12-22, #152 + extra):** `moonscript.svg` (Material Symbols `dark-mode` crescent, Apache 2.0, smooth filled crescent with rounded tips in `yellow` #FFAD4C, fitted 14.5px) + folder pair `folder_moonscript*` in `yellowFolderAlt`; languageId `moonscript` + `.moon` extension; `tools/moonrepo.svg` (Simple Icons CC0 Moonrepo mark in `purple`) + folder pair `folder_moonrepo*` in `purpleFolderAlt` matching `.moon/` (moved out of generic `config` folder aliases) plus `moon.yml`/`moon.yaml`/`.moon.yml`/`.moon.yaml` file names. Preview-gated 2026-12-22.
- **WebAssembly + COBOL + Tcl (2026-12-22, #175/#130/#169):** `cobol.svg` (Material Icon Theme MIT folder-cobol 16-grid 2-path gear-C in `teal` #5CBAFD — refined from the 3-path 32-grid mark) + folder pair `folder_cobol*` in `tealFolderAlt` #83C2FE (languageId `cobol`, `.cob`/`.cbl`/`.cpy`/`.cobol`); `tcl.svg` (Phosphor MIT `feather-fill` smooth single-path feather in `seafoam` #41C09C — refined from the fragmented Material feather) + folder pair `folder_tcl*` in `seafoamFolderAlt` #7FD2BB (languageId `tcl`, `.tcl`/`.tm`); `folder_wasm*` pair reusing existing `platforms/webassembly.svg` glyph in `purpleFolderAlt` #BDA1FF matching folder `wasm` (existing `web-assembly` file icon maps `wasm`/`webassembly` + `.wasm`/`.wat`). Preview-gated 2026-12-22.
- **Common Lisp + Vimscript + V (2026-12-22, #132/#173/#174):** `commonlisp.svg` (Material Icon Theme MIT lisp circular swirl, reserved Material Lisp mark, in `red` #FF5B78) + folder pair `folder_commonlisp*` in `redFolderAlt` #FF8197 (languageIds `commonlisp`/`lisp`, `.lisp`/`.lsp`/`.cl`/`.asd`/`.fasl`, folder names `common-lisp`/`commonlisp`); `vimscript.svg` (Material Icon Theme MIT Vim glyph, line corners quadratic-filleted trim 1.6 in 32-grid ≈0.89px, in `seafoam` #41C09C) + folder pair `folder_vimscript*` in `seafoamFolderAlt` #7FD2BB (languageIds `vimscript`/`vim`, `.vim`, `.vimrc`/`vimrc`/`.gvimrc`/`gvimrc`); `vlang.svg` (Devicon-plain smooth V silhouette in `blue` #5D80FF) + folder pair `folder_vlang*` in `blueFolderAlt` #94BAFF (languageIds `v`/`vlang`, `.v`/`.vsh`). Preview-gated 2026-12-22.
- **Emacs Lisp + Ballerina + ReasonML (2026-12-22, #139/#126/#161):** `emacslisp.svg` (Simple Icons CC0 GNU Emacs circular swirl rendered as a filled disc — outer disc + swirl cutout, evenodd — in `purple` #AB7AFF; ringed outline replaced per maintainer review) + folder pair `folder_emacslisp*` in `purpleFolderAlt` #BDA1FF with matching evenodd cutout (languageIds `emacs-lisp`/`elisp`, `.el`/`.elc`, folder names `emacs-lisp`/`emacslisp`); `ballerina.svg` (Material Icon Theme MIT Ballerina glyph, line corners quadratic-filleted trim 1.6 in 32-grid ≈0.83px, in `seafoam` #41C09C) + folder pair `folder_ballerina*` in `seafoamFolderAlt` #7FD2BB (languageId `ballerina`, `.bal`); `reasonml.svg` (Simple Icons CC0 Reason RE square, line corners quadratic-filleted trim 1.4 in 24-grid ≈0.85px, in `redFolder` #FF4466) + folder pair `folder_reasonml*` in `redFolderAlt` #FF8197 (languageIds `reason`/`reasonml`, `.re`/`.rei`, folder names `reasonml`/`reason`). Preview-gated 2026-12-22.
- **Lean + Free Pascal + CFML (2026-12-22, #150/#143/#129):** `lean.svg` (crisp geometric official stacked L∃∀N monogram redrawn as 10 uniform 1.5px rounded capsules in `blue` #5D80FF; replaces traced favicon and standalone ∃ per maintainer review) + folder pair `folder_lean*` in `blueFolderAlt` #94BAFF (languageId `lean`, `.lean`); `freepascal.svg` (Material Icon Theme MIT Pascal italic P, line corners quadratic-filleted trim 1.4 in 24-grid ≈0.85px, in `teal` #5CBAFD) + folder pair `folder_freepascal*` in `tealFolderAlt` #83C2FE (languageIds `free-pascal`/`freepascal`, `.pp`/`.p`/`.lpr`/`.lfm`/`.lpi`, `.pas` stays Delphi, folder names `free-pascal`/`freepascal`); `cfml.svg` (File Icons ISC ColdFusion Cf swash in `teal` #5CBAFD) + folder pair `folder_cfml*` in `tealFolderAlt` #83C2FE (languageIds `cfml`/`coldfusion`, `.cfm`/`.cfc`/`.cfml`). Preview-gated 2026-12-22.
- **8th + ABAP + Arturo (2026-12-22, #123/#124/#125):** `8th.svg` (official 8th-dev.com octagon + white 8th wordmark traced to clean vector paths, `green` #84D877 + literal white, 14.5px) + folder pair `folder_8th*` on grayFolder keeping green + white (languageId `8th`, `.8th`); `abap.svg` (Simple Icons CC0 SAP trapezoid + knocked-out SAP wordmark, the established SAP-shaped ABAP icon from Material Icon Theme, recoloured `teal` #5CBAFD, 14.5px wide) + folder pair `folder_abap*` in `tealFolderAlt` #83C2FE (languageId `abap`, `.abap`); `arturo.svg` (official Arturo scorpion silhouette from arturo-lang/arturo docs/images/logo.png traced to a single smooth path in `purple` #AB7AFF, 14.5px) + folder pair `folder_arturo*` in `purpleFolderAlt` #BDA1FF (languageId `arturo`, `.art`). Preview-gated 2026-12-22.
- **Batch + Cairo + APL (Dyalog) (2026-12-23, #127/#128/#136):** `batch` reuses existing `powershell.svg` (`.bat`/`.cmd` + `bat` languageId mapped back to powershell; no dedicated `batch.svg` after maintainer review) + dedicated folder pair `folder_batch*` on grayFolder reusing the powershell glyph in `blueFolderAlt` #94BAFF (folder `batch`); `cairo.svg` (official cairo-lang.org favicon mark traced: `redFolder` #FF4466 disc + `darkTeal` #354763 running figure, 14.5px) + folder pair `folder_cairo*` on grayFolder keeping both colours (languageId `cairo`, `.cairo`, folder `cairo`); `apl.svg` (official dyalog.com 2025 D glyph in `orangeFolder` #FD7334, 14.5px) + folder pair `folder_apl*` in `orangeFolderAlt` #FFA366 (languageIds `apl`/`dyalog-apl`, `.apl`/`.apln`/`.apls`/`.dyalog`, folder names `dyalog-apl`/`apl`/`dyalog`). Preview-gated 2026-12-23.
- **Euphoria + Factor + Futhark (2026-12-26, #141/#142/#145):** `euphoria.svg` (official openEuphoria mongoose mascot, `openeuphoria.org/logos/mongoose-color-lite3.svg`, CC BY-NC-SA 3.0, simplified to 5 palette colours — `yellow` #FFAD4C fur, `yellowFolder` #FF9B20 shading, `orangeFolder` #FD7334 iris, `darkRed` #762F35 outline, `white` #BEBED1 eye — 5 merged paths, fitted 14.5px) + folder pair `folder_euphoria*` on grayFolder keeping all five colours (languageId `euphoria`, `.e`/`.exw`/`.exu`/`.eu`; `.ex` stays Elixir due conflict, folder `euphoria`); `factor.svg` (File Icons ISC running-dinosaur silhouette in `yellow` #FFAD4C, fitted 14.5px) + folder pair `folder_factor*` in `yellowFolderAlt` #FFC076 (languageId `factor`, `.factor`, `.factor-rc`/`.factor-boot-rc`, folder `factor`); `futhark.svg` (official `diku-dk/futhark` `assets/logo.svg` hedgehog silhouette in `redFolder` #FF4466, fitted 14.5px) + folder pair `folder_futhark*` in `redFolderAlt` #FF8197 (languageId `futhark`, `.fut`, folder `futhark`). Preview-gated 2026-12-26.
- **Idris + J + jq (2026-12-27, #147/#148/#149):** `idris.svg` (official `idris-lang/Idris-dev` `logos/logo.svg` dragon-wing mark, 4 paths merged to 1, in `redFolder` #FF4466 — brand #8A0819 adapted for readability — fitted 14.5px) + folder pair `folder_idris*` in `redFolderAlt` #FF8197 (languageIds `idris`/`idris2`, `.idr`/`.lidr`, folder `idris`); `j.svg` (File Icons ISC stylized J silhouette in `teal` #5CBAFD, fitted 14.5px) + folder pair `folder_j*` in `tealFolderAlt` #83C2FE (languageId `j`, `.ijs`, folder `j`); `jq.svg` (official `jqlang.org/jq.svg` `./jq` wordmark recoloured to a single `gray` #9595AC so it stays visible on light and dark backgrounds in every variant, fitted 14.5px wide) + folder pair `folder_jq*` on grayFolder with the same gray glyph (languageId `jq`, `.jq`, folder `jq`). Preview-gated 2026-12-27.
- **LFE + Pharo + Pyret (2026-12-27, #151/#154/#157):** `lfe.svg` (official `lfe.org` favicon five-petal clover mark recoloured to `seafoam` #41C09C, official #206D44 adapted, fitted 14.5px) + folder pair `folder_lfe*` in `seafoamFolderAlt` #7FD2BB (languageId `lfe`, `.lfe`, folder `lfe`); `pharo.svg` (official Pharo Beacon v3.0 lighthouse glyph only — no ring — flattened into palette tokens: `yellow` fire, `darkTeal` cap, `redFolder`/`purple`/`teal` stripes; fitted 14.5px) + folder pair `folder_pharo*` on grayFolder keeping all five colours (languageIds `pharo`/`pharo-smalltalk`, `.st`, folder names `pharo-smalltalk`/`pharo`); `pyret.svg` (official `brownplt/pyret-lang` `lang/img/pyret-icon.svg` simplified to three flat palette-token paths — `redFolder` body #FF4466, `blue` patch #5D80FF, `gray` #9595AC limbs — outlines dropped, fitted 14.5px) + folder pair `folder_pyret*` on grayFolder keeping all three colours (languageId `pyret`, `.arr`, folder `pyret`). Preview-gated 2026-12-27.
- **Raku + Roc + Sather (2026-12-29, #160/#164/#165):** `raku.svg` (File Icons ISC Camelia butterfly silhouette, magenta #F269A4, single path fitted 14.5px; Raku associations moved off perl to `raku`/`perl6` + `.raku`/`.rakumod`/`.rakutest`/`.rakudoc`/`.nqp`/`.p6`/`.pl6`/`.pm6`, `.pl`/`.pm`/`.pod`/`.t`/`.psgi` stay Perl) + folder pair `folder_raku*` in `magentaFolderAlt` #FF8CC7 (folder names `raku`/`perl6`); `roc.svg` (official `roc-lang.org/favicon.svg` origami-bird polygon in `purple` #AB7AFF, fitted 14.5px) + folder pair `folder_roc*` in `purpleFolderAlt` #BDA1FF (languageId `roc`, `.roc`, folder `roc`); `sather.svg` (Sather Tower / Campanile glyph adapted from Exercism Sather badge tower geometry / GNU Sather logo motif, 1.25× widened optical correction, `blue` #5D80FF body/cap/base, `yellow` #FFAD4C gold top/roof, literal white clock/windows) + folder pair `folder_sather*` on grayFolder keeping all three colours (languageId `sather`, `.sa`, folder `sather`). Preview-gated 2026-12-29.
- **SML + SNOBOL4 + Uiua (2027-01-01, #167/#168/#170):** `sml.svg` (Material Icon Theme MIT ML monogram in `red` #FF5B78, fitted 14.5px; languageIds `sml`/`standard-ml` + `.sml`/`.sig`/`.fun`; `.ml` stays OCaml) + folder pair `folder_sml*` in `redFolderAlt` #FF8197; `snobol4.svg` (seafoam #41C09C rounded-square S4 badge adapted from Exercism SNOBOL4 badge inner square/S4 geometry, literal white 1.5px strokes; languageIds `snobol`/`snobol4` + `.sno`; folder names `snobol4`/`snobol`) + folder pair `folder_snobol4*` on grayFolder keeping seafoam + white; `uiua.svg` (Material Icon Theme MIT swirl merged into a single path in `teal` #5CBAFD, fitted 14.5px; languageId `uiua` + `.ua`) + folder pair `folder_uiua*` in `tealFolderAlt` #83C2FE. Preview-gated 2027-01-01.
- **Unison + VB.NET + Wren (2027-01-01, #171/#172/#176):** `unison.svg` (official `unison-lang.org/favicon.svg` triquetra knot, single path in `seafoam` #41C09C, fitted 14.5px; languageId `unison` + `.u`) + folder pair `folder_unison*` in `seafoamFolderAlt` #7FD2BB; `vbnet.svg` (official Microsoft Visual Basic rounded-hexagon badge traced from `learn.microsoft.com/dotnet/media/logo_vb.png` in `blue` #5D80FF with literal white VB letters (Devicon MIT geometry, 1.12× optical scale), fitted 14.5px; `vbnet`/`vb` languageIds + `.vb` (moved off visual-studio; `.vbs`/project files stay visual-studio); folder names `vbnet`/`vb.net`/`visual-basic`/`visualbasic`) + folder pair `folder_vbnet*` on grayFolder keeping blue + white; `wren.svg` (Exercism Wren bird-only geometry in `orangeFolder` #FD7334, fitted 14.5px; languageId `wren` + `.wren`) + folder pair `folder_wren*` in `orangeFolderAlt` #FFA366. Preview-gated 2027-01-01.
- **Jest (re-approved 2026-12-17 from #102):** `tools/jest.svg` (filled
  jester hat in `red`) + full-glyph `folder_jest` / `folder_jest_open`
  pair; exact names `jest.config.*`, `jest.setup.*`, `jest.teardown.*`
  (ts/tsx/js/jsx/lua/luau/mjs/mts/cjs/cts/json) and `.jestrc` +
  `.jestrc.json`/`.jestrc.js`, folder `jest`. `.lestrc` and folder `lest/`
  remain separate (Lest, #129).
- **Protobuf (re-approved 2026-12-17 from #123):** `languages/proto.svg`
  (JetBrains 16×16 split-chevron original, palette-mapped, 14px fit);
  `.proto` extension and `proto`/`proto3`/`protobuf` languageIds.
  `folder_proto` / `folder_proto_open` reuse the exact full 4-colour glyph
  on `grayFolder` bodies (closed mask-cut incl. central-hole cut; open
  uncut `_folder_open` stroke frame masked with the same glyph clearance)
  and map folder names `proto`, `protos`, `protobuf`.
- **Liquid (re-approved 2026-12-17 from #116):** `languages/liquid.svg`
  (Material liquid silhouette in `blue` with a mask-carved inner highlight);
  `.liquid` extension and `liquid` languageId. No dedicated Liquid folder icon
  exists in upstream or the major icon themes — Liquid projects already map
  conventional folders to existing pairs (`_layouts`/`layout`, `templates`,
  `theme`/`_sass` → styles, `_data` → database), so no new folder pair is added.
- **Groovy (re-approved 2026-12-18 from #20):** `languages/groovy.svg`
  (Material stylized-G path with same-colour outline for weight, `teal`);
  `.groovy`/`.gvy`/`.gy`/`.gsh` extensions and `groovy` languageId. No
  dedicated Groovy folder icon exists in upstream or the major icon themes
  (vscode-icons, Material, Catppuccin), so no folder pair is added.
- **Jenkins (re-approved 2026-12-18 from #20):** `tools/jenkins.svg`
  (exact Devicon full official butler + red circle + cup artwork, 12 literal
  brand hexes preserved Wally-style so it renders identically across all
  variants); `Jenkinsfile` exact-name mapping moved off the interim
  `workflow` icon.
- **Renovate (re-approved 2026-12-18 from #20):** `tools/renovate.svg`
  (exact Simple Icons paint-roller path in `teal`, filled with same-colour
  outline for weight, 14.5px tall); exact names `renovate.json`,
  `renovate.json5`, `renovate.config.{ts,js,mjs,cts,mts,cjs}`.
  `folder_renovate` / `folder_renovate_open` reuse the exact R5 paint-roller
  glyph on `blueFolder` bodies (closed mask-cut silhouette; open uncut
  `_folder_open` frame masked with the same glyph cut) and map folder names
  `renovate`, `.renovate` (moved off `folder_config`). Inspired by
  Catppuccin's folder pair.
- **Caddy (re-approved 2026-12-18):** `tools/caddy.svg` (simplified
  Charmed generic lock glyph filled `green`; official 2023 lock+link vector
  rejected for 16px); exact `Caddyfile` name mapping. Catppuccin has a
  `folder_caddy`/`folder_caddy_open` reference; pair shipped: seafoamFolder
  body + seafoamFolderAlt lock glyph, mask-cut; folder name `caddy`.
- **NGINX (re-approved 2026-12-18):** `tools/nginx.svg` (our rounded
  C-family hexagon container + exact NGINX N glyph, original `#019639` green
  - `#FFFFFF` N preserved Wally-style); exact `nginx.conf` name mapping.
    `folder_nginx` / `folder_nginx_open` shipped: grayFolder body + exact
    rounded hex glyph, mask-cut; folder name `nginx`.
- **Bazel (re-approved 2026-12-18 from 5e1e667):** `tools/bazel.svg`
  (exact vscode-icons faceted-heart geometry with Rounded C same-colour round
  joins; palette-mapped `green`/`seafoam`/`seafoamFolder`/new `deepGreen`
  `#0F6B4A`); exact names `BUILD`, `BUILD.bazel`, `MODULE.bazel`, `WORKSPACE`,
  `WORKSPACE.bazel`, `.bazelrc`. No dedicated Bazel folder icon exists in
  upstream/themes; folder pair not added.
- **OpenTelemetry (re-approved 2026-12-18 from 5e1e667):** `tools/opentelemetry.svg`
  (exact Devicon telescope vector, original `#425CC7` blue + `#F5A800` amber
  preserved Wally-style); exact names `otelcol.yaml`, `otelcol.yml`,
  `otel-collector.yaml`, `otel-collector.yml` under `otel`. Old removed
  `otel.svg` not reused. No dedicated folder icon found.
- **Helm (re-approved 2026-12-18 from 5e1e667):** `tools/helm.svg`
  (MDI full ship’s-wheel icon `mdi:helm`, Apache-2.0, recoloured to
  `tealFolder`; chosen over wordmark and official rungs-only options);
  exact `Chart.yaml` name mapping. `folder_helm` / `folder_helm_open`
  shipped: tealFolder body + tealFolderAlt wheel glyph, mask-cut; folder
  name `helm`.
- **Loki (re-approved 2026-12-18 from 5e1e667):** `tools/loki.svg`
  (fresh official Grafana Labs `logo-loki.svg` paths flattened to
  `orangeFolder`; same-colour outline 1.2 in the 48-grid brings 16px ink
  from 19.6% to 28.8% matching Grafana/Tempo; 14.5px tall); exact names
  `loki.yaml`, `loki.yml`. Old removed Loki asset not reused.
- **Tempo (re-approved 2026-12-18 from 5e1e667):** `tools/tempo.svg`
  (fresh official Grafana Labs `grafana-tempo.svg` single path flattened to
  `orangeFolder`; 14.5×11.81px, ink 28.8%); exact names `tempo.yaml`,
  `tempo.yml`. Old removed Tempo asset not reused.
- **TanStack (re-approved 2026-12-18 from 5e1e667):**
  `frameworks/tanstack/tanstack.svg` base (fresh current Simple Icons
  TanStack palm/oval emblem, added 2025 with permission; 14.5px tall, filled
  `red` token) maps `routeTree.gen.ts` / `routeTree.gen.js`. Added 25 product
  color clones in `frameworks/tanstack/` (`tanstack-<product>` keys) using
  official TanStack category colors mapped to Charmed tokens — Framework →
  `green`, Data & State → `orange`, UI → `teal`, UX/Performance → `yellow`,
  Tooling → `gray`. Default exact triggers: `tsr.config.json`, `__root.tsx`
  → `tanstack-router`; `.cta.json` → `tanstack-create-tsrouter-app`.
  Opt-in built-in `tanstack` pack maps all 25 product suffixes across
  `ts`/`tsx`/`js`/`jsx` (100 extension associations) to the matching
  `tanstack-<product>` variants; not default-enabled due generic-name
  collisions. Old removed TanStack asset not reused.
- **Framework icons and opt-in packs (2026-12-18):** new `frameworks/`
  icons `solid.svg` (official flat 2-tone blue; white ribbon replaced with
  Solid's own deep blue `#0A4593` and mapped across all four themes via
  `solidPrimary`/`solidSecondary` — Base `#0AA0EF`/`#0A4593`, Light
  `#008EDC`/`#0A4593`, Soft `#239EE3`/`#235398`, Warm `#1B9ADE`/`#1B4589`;
  same-colour stroke thickening +1.2px effective),
  `qwik.svg` (official cyan/purple + literal white lightning bolt restored),
  `preact.svg` (official orbit + dot glyph-only, purple, rebuilt with uniform
  1.5px house strokes), `lit.svg` (official 4-shape flame,
  teal/blue/darkTeal), `alpine.svg` (official 2-polygon mark with rounded
  corners, teal/darkTeal), `angular.svg` (official v17+ shield, red token),
  `ember.svg` (official E glyph-only, red, circle removed), `rxjs` base +
  6 concept variants (`rxjs-observable`, `rxjs-observer`, `rxjs-operator`,
  `rxjs-scheduler`, `rxjs-subject`, `rxjs-subscription` in
  `frameworks/rxjs/`), and `tsrx.svg` (official TSRX lettering split into
  LaTeX-style stacked TS/RX, purple, no tile). New mask-cut folder pairs:
  `folder_solid`, `folder_qwik`, `folder_preact`, `folder_lit`,
  `folder_alpine`, `folder_angular`, `folder_ember`, `folder_rxjs`;
  `folder_react*.svg` redundant clipPath refs cleaned. Default `.tsrx`
  extension and languageId map to `tsrx`. New built-in opt-in packs (own
  packs for Angular and RxJS): `react`, `solid`, `qwik`, `preact`, `svelte`,
  `vue`, `lit`, `alpine`, `angular`, `ember`, `rxjs`, `astro` alongside
  `nest` (default) and `tanstack` (opt-in, 14 built-in packs total); map
  component extensions (`jsx`/`tsx`/`tsrx` where applicable), languageIds and
  folder scopes (`components`, framework folder names; Angular role
  suffixes/config names; Ember `gjs`/`gts`/`hbs`; Lit opt-in `lit.*`
  suffixes; RxJS `rxjs.*` + concept suffixes across `ts/tsx/js/jsx/tsrx`
  (35 associations) and folders `rxjs`/`operators`/`observables`/`observers`/
  `schedulers`/`subjects`/`subscriptions`). Preview-gated 2026-12-18.
- **SBT (re-approved 2026-12-18 from ab77cc5):** `tools/sbt.svg` (fresh
  official `eed3si9n/sbt-logo` 2017 wordmark, CC BY-SA 4.0; dark red-brown
  #380D09 mapped to `orange` token, same-colour outline for 16px weight);
  exact triggers `build.sbt`, `*.sbt` moved off `scala`.
- **Ant (re-approved 2026-12-18 from 5e1e667):** custom original Charmed ant
  mascot in `red` matching the PHP/Gradle solid-mascot style (not the ASF
  oak-leaf logo); exact trigger `build.xml` only.
- **Language-named folder pairs (2026-12-18):** every language mark in
  `icons/languages/` without an exact-name folder now has a mask-cut Charmed
  folder pair and an exact folder-name mapping: assembly, c, clojure, cpp,
  cs, dart, fortran, gleam, go, graphql, groovy, java, julia, kotlin, latex,
  liquid, lua, makefile, markdown, nim, nix, objc, odin, pcss, perl, php,
  powershell, python, ruby, rust, scala, shell, swift, zig. Bodies use the
  matching `*Folder` token; monochrome glyphs map to `*FolderAlt`;
  multicolour marks stay original on `grayFolder` (gleam on `magentaFolder`,
  shell on `seafoamFolder`). Folder names equal the language key
  (`python/`, `rust/`, `go/`, …). Preview-gated 2026-12-18.
- **All language-named folder pairs, part 2 (2026-12-18):** added the same
  mask-cut folder pairs for the remaining language-associated file icons and
  shared language assets: css, html, scss, astro, binary, cmake, csv, docker,
  git, godot, hcl, ini (config gear for ini/properties), prisma,
  react, svelte, terraform, text, toml, vue, workflow, xml, yaml. Exact
  language folder names map to dedicated pairs (`css`, `html`, `scss`, `sass`,
  `workflow`/`workflows` moved off `styles`/`page`/`service`; `binary` moved
  off `bin`); existing semantic folders (`styles`, `page`, `bin`, `config`,
  `json`, `svg`, `database`) stay. Preview-gated 2026-12-18.
- **Foundation:** Biome, GraphQL, Nitro, Storybook retained; `folder_game`
  mask-cut pair; semantic catalog slicing, manifest, scoped icon packs and
  custom icons, architecture/pack checks and tests.

## 2. Removed by cleanup — maintainer decision required

The following icons were removed as unapproved/withdrawn and currently have
**no mappings** (triggers fall back to generic icons). They stay out of the active queue unless the
maintainer explicitly approves a re-attempt.

### Removed in `ab77cc5` (#20) — 8 assets remain removed

| Removed icon(s)                                                                                 | Triggers                                                                | Notes / recommendation                               |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------- |
| Pug                                                                                             | `.pug`                                                                  | Extension language; lower priority                   |
| Microsoft Office suite (`access`, `excel`, `onenote`, `powerpoint`, `project`, `visio`, `word`) | `.accdb`, `.xlsx`, `.one`, `.pptx`, `.mpp`, `.vsd`, `.docx` and related | Not developer-focused; stay removed unless requested |

### Removed in `5e1e667` — 1 asset remains removed

Shader (`glsl`, `hlsl`, `wgsl` and related extensions).
Clojure was also removed in that commit and restored at its new path in
`4086418`; Loki, Tempo, TanStack, and Ant were re-approved and shipped
2026-12-18 (§1).

### Recommendation (pending maintainer decision)

Rather than re-attempt the whole set, pick a small high-value subset with
exact triggers. Suggested order if approved: **Pug** (Stylus shipped 2026-12-21).
Jenkins, Groovy, Renovate, Caddy, NGINX, Bazel, OpenTelemetry, Helm, Loki,
Tempo, TanStack, SBT, Ant, and the framework icon/pack batch shipped
2026-12-18; Liquid shipped 2026-12-17; keep Office and
Shader removed unless explicitly requested. Each approved icon goes through the full §5 visual gate one at a
time.

## 3. Tier 0 — complete

All original Tier-0 association-only items are shipped (§1). The final
bundle added `.sbt`/`build.sbt` → `scala` (reassigned to `sbt`, shipped
2026-12-18), `libs.versions.toml` → `package-config`, and
`lombok.config` → `config`. `Jenkinsfile` now maps to
`jenkins` after the brand re-approval (2026-12-18).
`application*.yml` stays unbranded (shared with Quarkus/Micronaut/Jakarta —
false-positive risk). `renovate.*` now maps to `renovate` (shipped
2026-12-18).

## 4. Tier 1 remaining — new brand SVGs (only after approval)

No original Tier-1 brands remain; the removed assets left in §2 are Pug,
Shader, and the Office suite (Stylus shipped and examples/moonwave folder pairs restored 2026-12-21). Do not
re-register any of them until the maintainer chooses a subset; each needs a
fresh brief (fidelity mode, authoritative source, exact triggers) and the
§5 preview gate.

## 5. Tier 2 — deferred brand wave (only with exact triggers)

Not previously shipped; no removals apply except those listed in §2.

Alertmanager (`alertmanager.yml/yaml`) · Grafana Alloy (`.alloy`,
`config.alloy`) · Elasticsearch/OpenSearch/Kibana (exact node configs) ·
Vagrant (`Vagrantfile`) · Skaffold/Tilt/Drone (exact names, low) · GitLab
brand (reassign `.gitlab-ci.yml` off the `git` icon) · PostgreSQL/SQLite
brands (reassign dialect extensions only; `.sql` stays `database`) ·
Traefik/HAProxy/Kong/RabbitMQ/NATS/Temporal/Flink/Airflow/Superset/Vault
(exact-name configs only) · Kustomize (`kustomization.yaml`) · Pulumi
(`Pulumi.yaml/yml`) — both were preview candidates only, never committed ·
Less split from `css` · VitePress/Pinia folder pairs (2 SVGs each, low).
Nitro is already its own icon (`nitro.config.ts` → `nitro`).

## 6. Tier 3 — generic role glyphs (only if pursued deliberately)

Generic (non-brand) suffix role glyphs (`*.module/controller/service/guard/
pipe/dto/entity/repository/schema/interface/type/enum/const/model/generated/...`)
are **all currently absent**; the default-enabled `nest` pack maps NestJS
role suffixes to Nest-branded colour clones (accepted false-positive risk,
opt-out via `activeIconPacks: []`). Generic role glyphs for other frameworks
would each need a _generic_ role glyph (never the Nest/Kubb brand), in TS
**and** JS variants. Folder coverage already cushions many roles
(`controller(s)`, `hooks`, `middleware`, `mocks`, `types`, `exceptions`
folders).

Recommendation: defer. If pursued, start with the most distinctive,
cross-tool suffixes (`generated`, `schema`, `dto`, `entity`, `interface`)
and accept false positives outside any one framework. A single Nest brand
glyph sprayed across all `*.{role}.ts` is the fewest-SVG option and the
highest false-positive risk (Angular `*.module/service/pipe.ts`…) — reject.

## 7. Reject / impossible in the current engine

- **Path-aware Nuxt/Vue patterns** (`components/`, `layouts/`, `pages/`,
  `server/api/`, `composables/use*`, `.storybook/main.ts`) — folders already
  covered (`folder_component/layout/page/hooks/middleware`); files impossible.
- **Spring sub-brands and roles** (Security/Data/Cloud/Batch/WebFlux/…,
  `*Controller/*Service/*Repository/*Application` suffixes) — identified by
  dependencies/annotations only. `application*.yml` is shared with
  Quarkus/Micronaut/Jakarta (F-risk); at most one Spring leaf icon later if
  tied to exact `application.*` names, accepting that risk.
- **TanStack per-product icons** — 25 product color clones now exist as
  `tanstack-<product>` registry keys (`frameworks/tanstack/*.svg`) using
  official TanStack category colors; no default suffix triggers are mapped
  because `*.query.ts`, `*.columns.ts`, `*.form.ts`, `*.mutation.ts`,
  `*.route.ts` collide with GraphQL/SQL/Next.js conventions (F-high). Only
  safe exact names map by default: `routeTree.gen.ts`/`.js` → `tanstack`,
  `tsr.config.json`/`__root.tsx` → `tanstack-router`, `.cta.json` →
  `tanstack-create-tsrouter-app`. An opt-in built-in `tanstack` pack maps
  `<product>.{ts,tsx,js,jsx}` for all 25 products (100 extensions).
- **Trigger-less brands:** Reka UI, Radix UI, Lucide, Iconify, CVA, Pinia
  (file), Vue DevTools, Volar, UnJS/H3/ofetch/Unplugin, OTLP/OpenTracing,
  VictoriaMetrics, OpenObserve, SigNoz, SkyWalking, Micrometer, Actuator,
  Kafka/Camel/Pulsar/Debezium configs, Consul agent files, Trino, Metabase,
  ClickHouse/MinIO/SeaweedFS, WSO2/Keycloak/Syncope/Cerbos/Better Auth files,
  OAuth/OIDC/SAML/LDAP protocols, OpenBao-vs-Vault distinction.
- **Generic-name triggers (F):** `deployment.yaml`, `service.yaml`,
  `values.yaml`, `server.xml`, `config.yaml/properties`, `auth.ts`,
  bare `main.ts`/`router.ts`, `*.store.ts`, `*.handlers.ts`, `*.hooks.ts`,
  `*.client.ts`, `*.schema.ts` as brand triggers.
- **Dialect brands by `.sql`** (MySQL/MariaDB/Oracle/SQL Server/Cockroach/
  Yugabyte/Db2/H2…) — indistinguishable by extension; `.sql` stays generic.
- **Legacy `rome.json`** — Biome v2 removed support; optional legacy
  association only, low value. **GritQL** `.grit` — plugin language, skip.
- **Office suite** — removed in #20 as unapproved; not developer-relevant.
  Stay removed unless the maintainer explicitly requests it.

## 8. Implementation order (binding)

1. Maintainer decides the §2 subset (if any).
2. Add approved §2/Tier-1 brands one at a time through the preview gate.
3. Tier 2/3 only on explicit demand; engine features (glob/path matching)
   are out of scope for VS Code icon themes.

The goal is complete, accurate coverage with the fewest necessary new SVGs —
not hundreds of redundant icons.
