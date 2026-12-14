<p align="center">
  <p align="center">
	<img src="assets/icon.png" alt="Logo" width="128" />
  </p>
  <h1 align="center"><b>Charmed Icons</b></h1>
</p>

<div align="center">

[![GitHub License](https://img.shields.io/github/license/Lenghak/charmed.ico?style=for-the-badge)](LICENSE.md)
![GitHub Stars](https://img.shields.io/github/stars/Lenghak/charmed.ico?style=for-the-badge&logo=github)

</div>

> **Fork notice:** This repository (`Lenghak/charmed.ico`) is an actively
> maintained **fork** of
> [`littensy/charmed-icons`](https://github.com/littensy/charmed-icons),
> published under the `Lenghak` publisher as **`Lenghak.charmed-ico`**
> (VS Code extension names cannot contain dots — the package name uses a
> hyphen, while the repo and settings namespace keep the dot).
> The Marketplace/Open VSX releases under `littensy` are upstream's — this
> fork is not yet published there, so builds from this repo are the fork's.
> Fork additions (new icons, associations, design docs) are AI-assisted and
> human-reviewed — see [`docs/icon-design.md`](docs/icon-design.md)
> (provenance, tools, and design rules) and
> [`docs/backlog.md`](docs/backlog.md). Upstream credit and the MIT license
> are preserved below.

## 📷 Previews

<details>
  <summary>🫐 Base</summary>
  <img src="assets/base.webp"/>
</details>
<details>
  <summary>🥥 Light</summary>
  <img src="assets/light.webp"/>
</details>
<details>
  <summary>🍇 Soft</summary>
  <img src="assets/soft.webp"/>
</details>
<details>
  <summary>🍓 Warm</summary>
  <img src="assets/warm.webp"/>
</details>

## 🔧 Usage

### This fork

This fork (`Lenghak.charmed-ico`) is not yet published on the Marketplace or
Open VSX — once released it will appear here. Until then, install a fork build
from this repo's [Releases](https://github.com/Lenghak/charmed.ico/releases)
page, or build from source.

### Upstream (original)

The original Charmed Icons by littensy are on the
[VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=littensy.charmed-icons)
and the [Open VSX Registry](https://open-vsx.org/extension/littensy/charmed-icons).

### Manual

1. Download the `.vsix` file from the [Releases](https://github.com/Lenghak/charmed.ico/releases) page (fork builds).
2. Open the Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`) in VS Code.
3. Run the `Extensions: Install from VSIX...` command.

## 🎨 Customization

### Settings

You can customize the icon theme with the following settings:

```jsonc
{
	// Set to `true` to disable folding arrows next to folder icons.
	"charmed.ico.hidesExplorerArrows": false,

	// Set to `when-expanded` to use outlines when the folder is expanded.
	// Set to `always` to always use outlined folder icons.
	// Set to `never` to always use filled folder icons.
	"charmed.ico.outlinedFolders": "when-expanded"
}
```

### Custom icon associations

Charmed Icons also supports custom icon associations (thanks to [Catppuccin Icons](https://github.com/catppuccin/vscode-icons/tree/main?tab=readme-ov-file#custom-icon-associations)):

```jsonc
{
	// Files with the language type `typescriptreact` will have the `react-typescript` icon.
	"charmed.ico.associations.languages": {
		"typescriptreact": "react-typescript"
	},

	// Files with the `spec.ts` extension will have the `test-blue` icon.
	"charmed.ico.associations.extensions": {
		"spec.ts": "test-blue"
	},

	// Files with the name `vite.config.ts` will have the `vite` icon.
	"charmed.ico.associations.files": {
		"vite.config.ts": "vite"
	},

	// Folders with the name `typings/` will have the `folder_types` icon.
	"charmed.ico.associations.folders": {
		"typings": "folder_types"
	}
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

---

<p align="center">
Charmed Icons is released under the <a href="LICENSE.md">MIT License</a>.
</p>

<div align="center">

[![MIT License](https://img.shields.io/github/license/Lenghak/charmed.ico?style=for-the-badge)](LICENSE.md)

</div>
