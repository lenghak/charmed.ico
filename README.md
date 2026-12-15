<p align="center">
  <img src="assets/icon.png" alt="charmed.ico logo" width="128" />
</p>

<h1 align="center">charmed.ico</h1>

<p align="center">
  <strong>Charming file &amp; folder icons for VS Code — Roblox (Luau), TypeScript/JavaScript web apps, and DevOps, in four pastel palette variants.</strong>
</p>

<p align="center">
  <a href="LICENSE.md"><img src="https://img.shields.io/github/license/Lenghak/charmed.ico?style=for-the-badge" alt="MIT License"></a>
  <a href="https://github.com/Lenghak/charmed.ico/stargazers"><img src="https://img.shields.io/github/stars/Lenghak/charmed.ico?style=for-the-badge&amp;logo=github" alt="GitHub stars"></a>
  <a href="https://github.com/littensy/charmed-icons"><img src="https://img.shields.io/badge/fork%20of-littensy%2Fcharmed--icons-blue?style=for-the-badge" alt="Fork of littensy/charmed-icons"></a>
</p>

<p align="center">
  <a href="#-previews">Previews</a> ·
  <a href="#-fork-additions">Fork additions</a> ·
  <a href="#-installation">Installation</a> ·
  <a href="#-customization">Customization</a> ·
  <a href="#-requests">Requests</a> ·
  <a href="#-gratitude">Credits</a>
</p>

> [!IMPORTANT]
> **Fork notice:** This repository (`Lenghak/charmed.ico`) is an actively
> maintained **fork** of
> [`littensy/charmed-icons`](https://github.com/littensy/charmed-icons),
> published under the `lenghakhok` publisher as **`lenghakhok.charmedico`**
> (VS Code extension names cannot contain dots, so the slug drops the dot —
> the repo, display name, and settings namespace keep it).
> The Marketplace/Open VSX releases under `littensy` are upstream's — this
> fork is **not yet published there**, so builds from this repo's Releases
> are the fork's. Fork additions (new icons, associations, design docs) are
> AI-assisted and human-reviewed — see
> [`docs/icon-design.md`](docs/icon-design.md) (provenance, design rules)
> and [`docs/backlog.md`](docs/backlog.md). Upstream credit and the MIT
> license are preserved below.

## 📷 Previews

Four palette variants — pick one in VS Code via **Preferences: File Icon Theme**:

| Variant  | Theme ID            | File icon theme label |
| -------- | ------------------- | --------------------- |
| 🫐 Base  | `charmed-ico`       | Charmed               |
| 🥥 Light | `charmed-ico-light` | Charmed Light         |
| 🍇 Soft  | `charmed-ico-soft`  | Charmed Soft          |
| 🍓 Warm  | `charmed-ico-warm`  | Charmed Warm          |

<details>
  <summary>🫐 Base</summary>
  <img src="assets/base.webp" alt="Base variant preview"/>
</details>
<details>
  <summary>🥥 Light</summary>
  <img src="assets/light.webp" alt="Light variant preview"/>
</details>
<details>
  <summary>🍇 Soft</summary>
  <img src="assets/soft.webp" alt="Soft variant preview"/>
</details>
<details>
  <summary>🍓 Warm</summary>
  <img src="assets/warm.webp" alt="Warm variant preview"/>
</details>

> [!NOTE]
> These screenshots predate this fork's additions (NestJS role icons, CMake,
> Kubb, Vitest, Prisma, Prometheus, and more — see
> [Fork additions](#-fork-additions)). They show the four palette variants;
> refreshed renders are on the way.

## ✨ Fork additions

On top of upstream Charmed Icons, this fork adds icons and associations for
the stacks it is actually used in:

- **Roblox / Lua (upstream base, kept intact)** — Luau, Rojo, Lune, Wally and
  the original Charmed set.
- **Web — TypeScript/JavaScript** — NestJS plus 26 per-role coloured clones,
  TanStack (`routeTree.gen.ts`), Vitest configs (moved off the Vite icon),
  shadcn (`components.json`), Prisma (`.prisma`, `schema.prisma`),
  Kubb (`kubb.config.*`), shared OpenAPI/Swagger specs, Biome, GraphQL,
  Nitro, Storybook.
- **JVM &amp; DevOps** — CMake, Gradle (`build.gradle(.kts)`, `gradlew`),
  Maven (`pom.xml`, `mvnw`), Groovy (`.groovy` family), Jenkins
  (`Jenkinsfile`), Clojure (`.clj/.cljs/.cljc/.edn`), Helm
  (`Chart.yaml`), NGINX (`nginx.conf`), Caddy (`Caddyfile`), Docker.
- **Observability** — Prometheus (`prometheus.yml/yaml`), OpenTelemetry
  (`otelcol.*`, `otel-collector.*`), Grafana (`grafana.ini/yaml/yml`),
  Loki, Tempo, and Renovate (`renovate.json`, `renovate.config.*`).

Every icon is designed at a true 16px in VS Code (light + dark, beside its
real neighbours) and recoloured from the shared palette tokens in
`scripts/palettes.ts`, so all four variants remap consistently. The full,
prioritised list of what exists and what's next lives in
[`docs/backlog.md`](docs/backlog.md); the design rules and provenance are in
[`docs/icon-design.md`](docs/icon-design.md).

## 🚀 Installation

### This fork (manual, from Releases)

This fork (`lenghakhok.charmedico`) is not yet on the Marketplace or Open VSX.
Install a fork build manually:

1. Download the `.vsix` file from this repo's
   [Releases](https://github.com/Lenghak/charmed.ico/releases) page.
2. Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`) in VS Code.
3. Run **Extensions: Install from VSIX...** and pick the file.

Or build from source (Bun 1.4.5, pinned in `packageManager`):

```sh
git clone https://github.com/Lenghak/charmed.ico.git
cd charmed.ico
bun install
bun run pack   # writes a .vsix you can install as above
```

### Upstream (original)

The original Charmed Icons by littensy are on the
[VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=littensy.charmed-icons)
and the [Open VSX Registry](https://open-vsx.org/extension/littensy/charmed-icons).
Those `littensy` releases are upstream's — they do not include this fork's
additions above.

## 🎨 Customization

### Settings

```jsonc
{
  // Set to `true` to disable folding arrows next to folder icons.
  "charmed.ico.hidesExplorerArrows": false,

  // Set to `when-expanded` to use outlines when the folder is expanded.
  // Set to `always` to always use outlined folder icons.
  // Set to `never` to always use filled folder icons.
  "charmed.ico.outlineFolders": "when-expanded",
}
```

### Custom icon associations

Charmed Icons also supports custom icon associations (thanks to
[Catppuccin Icons](https://github.com/catppuccin/vscode-icons/tree/main?tab=readme-ov-file#custom-icon-associations)):

```jsonc
{
  // Files with the language type `typescriptreact` will have the `react-typescript` icon.
  "charmed.ico.associations.languages": {
    "typescriptreact": "react-typescript",
  },

  // Files with the `spec.ts` extension will have the `test-blue` icon.
  "charmed.ico.associations.extensions": {
    "spec.ts": "test-blue",
  },

  // Files with the name `vite.config.ts` will have the `vite` icon.
  "charmed.ico.associations.files": {
    "vite.config.ts": "vite",
  },

  // Folders with the name `typings/` will have the `folder_types` icon.
  "charmed.ico.associations.folders": {
    "typings": "folder_types",
  },
}
```

> [!NOTE]
> See the [preview images](#-previews) for a list of available icons.

## 🙌 Requests

If you have any icon requests for this fork, please
[open an issue](https://github.com/Lenghak/charmed.ico/issues/new) here.

For the original upstream project, see
[littensy/charmed-icons](https://github.com/littensy/charmed-icons/issues).

## ❤️ Gratitude

Charmed Icons draws heavy inspiration from:

- [littensy/charmed-icons](https://github.com/littensy/charmed-icons): The original Charmed Icons project, which this fork builds on.
- [Catppuccin Icons](https://github.com/catppuccin/vscode-icons): Soothing pastel icons for VSCode.
- [Monospace Theme](https://github.com/keksiqc/monospace-theme): The Monospace Theme from Google's IDX.

This fork's own design system, skill provenance, and AI-assistance
disclosure are documented in [`AGENT.md`](AGENT.md) and
[`docs/icon-design.md`](docs/icon-design.md).

---

<p align="center">
Charmed Icons is released under the <a href="LICENSE.md">MIT License</a>.
</p>

<div align="center">

[![MIT License](https://img.shields.io/github/license/Lenghak/charmed.ico?style=for-the-badge)](LICENSE.md)

</div>
