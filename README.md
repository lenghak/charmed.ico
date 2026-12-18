<div align="center">

<img src="assets/icon.png" alt="charmed.ico logo" width="112" height="112" />

# charmed.ico

**Your workspace deserves a little charm. ✨**

A pastel-powered file and folder icon theme for **Visual Studio Code** —
a fork of [littensy/charmed-icons](https://github.com/littensy/charmed-icons),
built for TypeScript, JavaScript, Roblox, JVM, Vue, Nuxt, NestJS, and
DevOps.

[![License: MIT](https://img.shields.io/badge/license-MIT-8bd5ca?style=flat-square)](LICENSE.md)
[![Version: 0.11.0](https://img.shields.io/badge/version-0.11.0-cba6f7?style=flat-square)](CHANGELOG.md)
[![VS Code icon theme](https://img.shields.io/badge/VS_Code-icon_theme-89b4fa?style=flat-square&logo=visualstudiocode&logoColor=white)](#get-started)
[![Fork of littensy/charmed-icons](https://img.shields.io/badge/fork_of-charmed--icons-f5c2e7?style=flat-square)](https://github.com/littensy/charmed-icons)

[Pick your palette](#pick-your-palette) ·
[Explore the icons](#explore-the-icons) ·
[Built for your stack](#built-for-your-stack) ·
[Get started](#get-started) ·
[Report an issue](https://github.com/Lenghak/charmed.ico/issues)

</div>

---

## Pick your palette

Four pastel palettes sharing one icon collection, colors adapted per
palette via shared tokens (`scripts/palettes.ts`).

<table>
  <tr>
    <td align="center" width="50%">
      <h3>Base</h3>
      <sub><code>charmed-ico</code></sub>
      <br/><br/>
      <img src="assets/base.webp" alt="Charmed Base palette icon preview" width="100%" />
      <br/>
      <sub>The signature Charmed experience.</sub>
    </td>
    <td align="center" width="50%">
      <h3>Light</h3>
      <sub><code>charmed-ico-light</code></sub>
      <br/><br/>
      <img src="assets/light.webp" alt="Charmed Light palette icon preview" width="100%" />
      <br/>
      <sub>Soft colors, balanced for light themes.</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <h3>Soft</h3>
      <sub><code>charmed-ico-soft</code></sub>
      <br/><br/>
      <img src="assets/soft.webp" alt="Charmed Soft palette icon preview" width="100%" />
      <br/>
      <sub>Subtle, gentle, and easy on the eyes.</sub>
    </td>
    <td align="center">
      <h3>Warm</h3>
      <sub><code>charmed-ico-warm</code></sub>
      <br/><br/>
      <img src="assets/warm.webp" alt="Charmed Warm palette icon preview" width="100%" />
      <br/>
      <sub>A cozy take on your favorite icons.</sub>
    </td>
  </tr>
</table>

Previews are generated from the current registry (`bun run preview`).

---

## Explore the icons

Every icon is designed and checked at its actual 16px display size.
Rendered from the actual SVGs in this repository: the original
collection is the `v0.10.0` baseline; the extended sheet is everything
added since.

**Original Charmed collection**

<img src="assets/original-icons.webp" alt="Original Charmed Icons collection" width="100%" />

**Extended for modern development**

<img src="assets/extended-icons.webp" alt="Extended Charmed icon collection" width="100%" />

---

## Built for your stack

| Ecosystem                   | Highlights                                                                            |
| :-------------------------- | :------------------------------------------------------------------------------------ |
| **TypeScript & JavaScript** | TypeScript, JavaScript, JSX, TSX, configuration files, and common development tooling |
| **Backend & APIs**          | NestJS (including per-role icons), Kubb, GraphQL, OpenAPI, Swagger, Protobuf, Nitro   |
| **Frontend**                | Vue, Nuxt, shadcn, Storybook, Vitest, Jest, Liquid                                    |
| **JVM & build tools**       | Kotlin, Java, Gradle, Maven, Clojure, Groovy, Bazel, CMake                            |
| **Databases**               | Prisma and database-related files                                                     |
| **DevOps**                  | Docker, Jenkins, Renovate, Caddy, NGINX, Helm                                         |
| **Observability**           | Prometheus, Grafana, OpenTelemetry                                                    |
| **Roblox & Luau**           | Luau, Rojo, Lune, Wally, and the original Charmed collection                          |

Filename-aware too: `nest-cli.json` → NestJS, `kubb.config.ts` → Kubb,
`schema.prisma` → Prisma, `components.json` → shadcn, `jest.config.ts` →
Jest, `api.proto` → Protobuf, `theme.liquid` → Liquid, `Main.groovy` → Groovy, `Jenkinsfile` → Jenkins, `renovate.json` → Renovate, `Caddyfile` → Caddy, `nginx.conf` → NGINX, `BUILD.bazel` → Bazel, `otelcol.yaml` → OpenTelemetry, `Chart.yaml` → Helm, `pom.xml` → Maven.

**Details that make a difference**

- **Designed for 16px** — evaluated at display size, not enlarged previews.
- **Official identities** — follows official branding where appropriate,
  with documented optical adjustments for small sizes.
- **Palette tokens** — one icon set remaps across all four palettes.

---

## Get started

> [!IMPORTANT]
> This fork (`lenghakhok.charmedico`) is not yet published on the
> Marketplace or Open VSX; `littensy` listings are the upstream project.

**From a release:** download the `.vsix` from
[Releases](https://github.com/Lenghak/charmed.ico/releases), then in
VS Code run **Extensions: Install from VSIX...** and pick your palette
under **Preferences: File Icon Theme**.

**From source** (Bun 1.4.5, Node.js 20+):

```bash
git clone https://github.com/Lenghak/charmed.ico.git
cd charmed.ico
bun install
bun run generate
bun run pack   # writes charmedico-0.11.0.vsix
```

Then install the resulting `.vsix` as above.

---

## Make it yours

In **Settings (JSON)**:

```jsonc
{
  "charmed.ico.hidesExplorerArrows": false,
  "charmed.ico.outlineFolders": "when-expanded", // when-expanded | always | never
  "charmed.ico.associations.languages": { "typescriptreact": "react-typescript" },
  "charmed.ico.associations.extensions": { "spec.ts": "test-blue" },
  "charmed.ico.associations.files": { "vite.config.ts": "vite" },
  "charmed.ico.associations.folders": { "typings": "folder_types" },
}
```

Customize only the associations you need.

Use your own icons by mapping names to local `.svg` or `.png` files
(absolute or workspace-relative), then referencing those names in an
association. Packs can be scoped per framework, extended, and enabled with
`charmed.ico.activeIconPacks` — see [`docs/packs.md`](docs/packs.md) for
the priority rules and pack schema:

```jsonc
{
  "charmed.ico.customIcons": {
    "rbxms-model": "assets/rbxms-model.svg",
  },
  "charmed.ico.associations.extensions": {
    "rbxms": "rbxms-model",
  },
  "charmed.ico.activeIconPacks": ["nest"],
  "charmed.ico.iconPacks": {
    "preact": {
      "extends": "react",
      "associations": { "extensions": { "jsx": "react" } },
    },
  },
}
```

---

## Contribute

Missing your favorite framework or language?
[Open an issue](https://github.com/Lenghak/charmed.ico/issues/new) with
the tool name, an official logo/branding reference, example filenames,
and suggested associations.

Before contributing, review the
[Contributing Guidelines](CONTRIBUTING.md),
[icon design guide](docs/icon-design.md),
[backlog](docs/backlog.md), and
[Security Policy](SECURITY.md).

## Credits & provenance

Fork of [littensy/charmed-icons](https://github.com/littensy/charmed-icons),
itself inspired by [Catppuccin Icons](https://github.com/catppuccin/vscode-icons)
and the Monospace Theme; original attribution and MIT license retained.
Fork additions are AI-assisted and human-reviewed — see
[`AGENT.md`](AGENT.md) and [`docs/icon-design.md`](docs/icon-design.md).
Upstream `littensy` releases are not releases of this fork.

---

<div align="center">

**Make every file feel at home.**

[**MIT License**](LICENSE.md) ·
[**Changelog**](CHANGELOG.md) ·
[Releases](https://github.com/Lenghak/charmed.ico/releases)

</div>
