<div align="center">

<img src="assets/icon.png" alt="charmed.ico logo" width="112" height="112" />

# charmed.ico

**Your workspace deserves a little charm. ✨**

A beautifully coordinated, pastel-powered file and folder icon theme for
**Visual Studio Code**, designed for developers who care about the details.

Built for **TypeScript, JavaScript, Roblox, Kotlin, JVM, Vue, Nuxt,
NestJS, DevOps**, and everything in between.

<br/>

[![License: MIT](https://img.shields.io/badge/license-MIT-8bd5ca?style=flat-square)](LICENSE.md)
[![Version: 0.11.0](https://img.shields.io/badge/version-0.11.0-cba6f7?style=flat-square)](CHANGELOG.md)
[![VS Code icon theme](https://img.shields.io/badge/VS_Code-icon_theme-89b4fa?style=flat-square&logo=visualstudiocode&logoColor=white)](#get-started)
[![Fork of littensy/charmed-icons](https://img.shields.io/badge/fork_of-charmed--icons-f5c2e7?style=flat-square)](https://github.com/littensy/charmed-icons)

<br/>

[Pick your palette](#pick-your-palette) ·
[Explore the icons](#explore-the-icons) ·
[Built for your stack](#built-for-your-stack) ·
[Get started](#get-started) ·
[Make it yours](#make-it-yours) ·
[Report an issue](https://github.com/Lenghak/charmed.ico/issues)

</div>

---

## Pick your palette

Four carefully coordinated pastel palettes, each bringing a different
personality to your workspace.

Every palette shares the same icon collection, with colors thoughtfully
adapted to maintain harmony and readability.

<table>
  <tr>
    <td align="center" width="50%">
      <h3>Base</h3>
      <sub><code>charmed-ico</code></sub>
      <br/><br/>
      <img
        src="assets/base.webp"
        alt="Charmed Base palette icon preview"
        width="100%"
      />
      <br/>
      <sub>The signature Charmed experience.</sub>
    </td>
    <td align="center" width="50%">
      <h3>Light</h3>
      <sub><code>charmed-ico-light</code></sub>
      <br/><br/>
      <img
        src="assets/light.webp"
        alt="Charmed Light palette icon preview"
        width="100%"
      />
      <br/>
      <sub>Soft colors, beautifully balanced for light themes.</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <h3>Soft</h3>
      <sub><code>charmed-ico-soft</code></sub>
      <br/><br/>
      <img
        src="assets/soft.webp"
        alt="Charmed Soft palette icon preview"
        width="100%"
      />
      <br/>
      <sub>Subtle, gentle, and easy on the eyes.</sub>
    </td>
    <td align="center">
      <h3>Warm</h3>
      <sub><code>charmed-ico-warm</code></sub>
      <br/><br/>
      <img
        src="assets/warm.webp"
        alt="Charmed Warm palette icon preview"
        width="100%"
      />
      <br/>
      <sub>A cozy, expressive take on your favorite icons.</sub>
    </td>
  </tr>
</table>

> [!NOTE]
> The palette previews above are generated from the current icon registry
> (`bun run preview`) and show every registered file and folder icon.

---

## Explore the icons

A growing collection of recognizable, carefully crafted icons that make
your project structure easier to navigate.

From familiar programming languages to specialized frameworks, build tools,
and infrastructure, Charmed brings consistency to your Explorer.

Every icon is designed to remain recognizable at its actual 16px display
size, across both light and dark environments.

### The original Charmed collection

The familiar pastel icons that started it all, including the original
Roblox, Luau, and general development collection.

<img
  src="assets/original-icons.webp"
  alt="Original Charmed Icons collection"
  width="100%"
/>

### Extended for modern development

This fork expands Charmed with additional technology icons, configuration
files, and framework-aware associations.

<img
  src="assets/extended-icons.webp"
  alt="Extended Charmed icon collection"
  width="100%"
/>

> [!NOTE]
> Both gallery sheets are rendered from the actual SVG icons in this
> repository: the original collection is everything present at the
> `v0.10.0` baseline, and the extended sheet is everything added since.

---

## Built for your stack

Whether you're building a frontend application, a backend service, or
managing infrastructure, Charmed helps familiar files stand out.

| Ecosystem                   | Highlights                                                                            |
| :-------------------------- | :------------------------------------------------------------------------------------ |
| **TypeScript & JavaScript** | TypeScript, JavaScript, JSX, TSX, configuration files, and common development tooling |
| **Backend & APIs**          | NestJS (including per-role icons), Kubb, GraphQL, OpenAPI, Swagger, Nitro             |
| **Frontend**                | Vue, Nuxt, TanStack, shadcn, Storybook, Vitest                                        |
| **JVM & build tools**       | Kotlin, Java, Gradle, Maven, Groovy, Clojure, CMake, Bazel, Ant, sbt                  |
| **Databases**               | Prisma and database-related files                                                     |
| **DevOps**                  | Docker, Helm, NGINX, Caddy, Jenkins, Renovate                                         |
| **Observability**           | OpenTelemetry, Prometheus, Grafana, Loki, Tempo                                       |
| **Roblox & Luau**           | Luau, Rojo, Lune, Wally, and the original Charmed collection                          |

### File-aware by design

Charmed recognizes more than file extensions.

Specific filenames and conventions can receive their own icons, making
important files easier to spot in a busy project.

Examples include:

| File               | Recognition       |
| :----------------- | :---------------- |
| `nest-cli.json`    | NestJS            |
| `kubb.config.ts`   | Kubb              |
| `schema.prisma`    | Prisma            |
| `components.json`  | shadcn            |
| `routeTree.gen.ts` | TanStack Router   |
| `build.gradle.kts` | Gradle Kotlin DSL |
| `pom.xml`          | Maven             |
| `Chart.yaml`       | Helm              |
| `Jenkinsfile`      | Jenkins           |
| `renovate.json`    | Renovate          |

File associations are resolved according to the theme's supported
filename, extension, and language matching rules.

---

## Details that make a difference

### Designed for 16px

Icons are evaluated at their actual display size, not just enlarged
design previews.

The goal is simple: recognizable shapes, balanced proportions, and
comfortable visibility in the Explorer.

### Four coordinated palettes

Icon colors are mapped through shared palette tokens
(in `scripts/palettes.ts`).

The same collection can adapt to Base, Light, Soft, and Warm without
maintaining four independently designed icon sets.

### Recognizable technology identities

Where appropriate, icons follow official technology branding.

Complex marks may receive carefully documented optical adjustments
to preserve recognizability at small sizes.

### Thoughtful file associations

Recognizable configuration files, language conventions, and framework
filenames receive appropriate icons without unnecessary duplication.

### Personalizable

Override language, extension, filename, and folder associations
to match your own workflow.

---

## Get started

> [!IMPORTANT]
> This fork (`lenghakhok.charmedico`) is not yet published on the Visual
> Studio Code Marketplace or Open VSX.
>
> Existing marketplace listings maintained by `littensy` belong to the
> original upstream project and do not include this fork's additions.

### Option A: Install a release build

1. Visit the [releases page](https://github.com/Lenghak/charmed.ico/releases).
2. Download the `.vsix` package.
3. Open Visual Studio Code.
4. Open the Command Palette:
   - Windows/Linux: `Ctrl+Shift+P`
   - macOS: `Cmd+Shift+P`
5. Select **Extensions: Install from VSIX...**
6. Choose the downloaded package.
7. Run **Preferences: File Icon Theme**.

Select your preferred palette:

- Charmed
- Charmed Light
- Charmed Soft
- Charmed Warm

### Option B: Build from source

Requires Bun 1.4.5 (pinned via `packageManager` in `package.json`) and
Node.js 20+.

```bash
git clone https://github.com/Lenghak/charmed.ico.git
cd charmed.ico

bun install
bun run generate
bun run pack   # vsce pack — writes charmedico-0.11.0.vsix
```

Install the resulting `.vsix` using
**Extensions: Install from VSIX...**.

---

## Make it yours

Charmed provides settings for customizing your Explorer experience.

### Folder appearance

Open **Settings (JSON)** in Visual Studio Code:

```jsonc
{
  "charmed.ico.hidesExplorerArrows": false,
  "charmed.ico.outlineFolders": "when-expanded",
}
```

The `outlineFolders` setting supports:

- `when-expanded`
- `always`
- `never`

### Custom icon associations

You can override icons for languages, extensions, filenames, and folders.

```jsonc
{
  "charmed.ico.associations.languages": {
    "typescriptreact": "react-typescript",
  },

  "charmed.ico.associations.extensions": {
    "spec.ts": "test-blue",
  },

  "charmed.ico.associations.files": {
    "vite.config.ts": "vite",
  },

  "charmed.ico.associations.folders": {
    "typings": "folder_types",
  },
}
```

These examples use existing icon identifiers.

> [!TIP]
> Start with a built-in palette and customize only the associations
> that matter to your project.

---

## Contribute

Charmed grows through thoughtful additions, not just more icons.

Contributions should preserve the theme's visual consistency,
recognizability, and palette compatibility.

### Request an icon

Missing your favorite framework, language, or development tool?

[Open an issue](https://github.com/Lenghak/charmed.ico/issues/new)

Helpful information includes:

- Technology or tool name
- Official logo or branding reference
- Example filenames or extensions
- Suggested icon associations
- Relevant use cases

### Contributing guidelines

Before contributing, please review:

- [Contributing Guidelines](CONTRIBUTING.md)
- [`docs/icon-design.md`](docs/icon-design.md)
- [`docs/backlog.md`](docs/backlog.md)
- [Security Policy](SECURITY.md)

The icon design guide documents palette usage, visual standards,
brand adaptations, and exceptions.

---

## Credits & provenance

**charmed.ico** is an independently maintained fork of
[littensy/charmed-icons](https://github.com/littensy/charmed-icons).

The original project was inspired by
[Catppuccin Icons](https://github.com/catppuccin/vscode-icons)
and the [Monospace Theme](https://github.com/keksiqc/monospace-theme)
from Google's IDX.

The original project's attribution and MIT license are retained.

Fork-specific icons, file associations, and design documentation
are AI-assisted and human-reviewed. See [`AGENT.md`](AGENT.md) and
[`docs/icon-design.md`](docs/icon-design.md) for additional information.

This fork is maintained independently from upstream.

Marketplace and Open VSX releases published under `littensy`
are not releases of this fork.

---

<div align="center">

**Make every file feel at home.**

If Charmed makes your workspace a little nicer,
consider giving the repository a star.

<br/>

[**MIT License**](LICENSE.md) ·
[**Changelog**](CHANGELOG.md) ·
[Releases](https://github.com/Lenghak/charmed.ico/releases)

</div>
