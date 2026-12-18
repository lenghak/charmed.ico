# Icon packs and custom icons

Charmed supports scoped icon packs and user-supplied icons. VS Code icon
themes only support global maps (`languageIds`, `fileExtensions`,
`fileNames`, `folderNames`) — there is no path-based scoping. Use
workspace settings (`.vscode/settings.json`) to scope packs to a project.

## Priority (highest to lowest)

1. Workspace `charmed.ico.associations.*`
2. Workspace custom packs (`charmed.ico.iconPacks` in workspace settings)
3. User `charmed.ico.associations.*`
4. User custom packs (`charmed.ico.iconPacks` in user settings)
5. `charmed.ico.activeIconPacks` (array order: later entries win)
6. Built-in defaults

Workspace `activeIconPacks` replaces the user list. A workspace pack with
the same name merges over the user/built-in pack. User associations always
override pack associations for the same key.

## Settings

### `charmed.ico.customIcons`

Always-on custom icons. Map a name to a local `.svg`/`.png` path (absolute
or relative to a workspace folder), or use an object for folder icons with
a separate expanded state:

```jsonc
{
  "charmed.ico.customIcons": {
    "rbxms-model": "assets/rbxms-model.svg",
    "my-folder": {
      "path": "assets/my-folder.svg",
      "openPath": "assets/my-folder-open.svg",
    },
  },
  "charmed.ico.associations.extensions": {
    "rbxms": "rbxms-model",
  },
  "charmed.ico.associations.folders": {
    "my-folder": "my-folder",
  },
}
```

If a custom folder icon omits `openPath`, the expanded state reuses the
closed icon and a warning is written to the Charmed Icons output channel.

### `charmed.ico.activeIconPacks`

Array of pack names to enable. All listed packs are active; later entries
override earlier ones on conflicts.

```jsonc
{
  "charmed.ico.activeIconPacks": ["nest", "solid"],
}
```

Built-in `nest` pack is enabled by default to preserve existing role suffix
mappings (`*.controller.ts`, `*.service.ts`, etc.). Set `[]` to disable
all packs, or a workspace-specific list to scope packs to a project.

Built-in `tanstack` pack is **opt-in** and maps all 25 TanStack product
suffixes (`ai`, `charts`, `cli`, `config`, `create-tsrouter-app`, `db`,
`devtools`, `form`, `highlight`, `hotkeys`, `intent`, `markdown`, `mcp`,
`oracles`, `pacer`, `query`, `ranger`, `react-charts`, `redact`, `router`,
`start`, `store`, `table`, `virtual`, `workflow`) across
`ts`/`tsx`/`js`/`jsx` to their `tanstack-<product>` color variants — 100
suffix associations (e.g. `*.query.tsx`, `*.table.jsx`). Because generic
names such as `config.ts`, `store.ts`, `query.ts`, and `table.tsx` can
collide with other conventions, enable it explicitly (ideally scoped to a
workspace):

```jsonc
{
  "charmed.ico.activeIconPacks": ["nest", "tanstack"],
}
```

Built-in **framework packs** are **opt-in** and workspace-scoped. Enable
one framework pack per workspace (later entries win on collisions) to map
component files and folder basenames to framework icons:

| Pack                      | File associations                                                                                                                                                                     | Folder associations                                                                                        |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `react`                   | `jsx` → `react`; `tsx`, `tsrx` → `react-typescript`; both React languageIds                                                                                                           | `components`, `react` → `folder_react`                                                                     |
| `solid`, `qwik`, `preact` | `jsx`, `tsx`, `tsrx` → framework icon; both React languageIds                                                                                                                         | `components`, framework name → `folder_<name>`                                                             |
| `svelte`                  | `svelte` → `svelte` (existing)                                                                                                                                                        | `components`, `svelte` → `folder_svelte`                                                                   |
| `vue`                     | `vue` → `vue` (existing); `jsx`, `tsx`, `tsrx` → `vue`                                                                                                                                | `components`, `vue` → `folder_vue`                                                                         |
| `lit`                     | opt-in dotted suffixes `lit.ts`, `lit.tsx`, `lit.js`, `lit.jsx` → `lit`                                                                                                               | `components`, `lit` → `folder_lit`                                                                         |
| `alpine`                  | no official extension; folder scope only (add custom `files`/`extensions`)                                                                                                            | `components`, `alpine` → `folder_alpine`                                                                   |
| `angular`                 | `component.ts/js/html`, `directive.ts/js`, `pipe.ts/js` → `angular`; exact `angular.json`, `.angular-cli.json`, `ng-package.json`                                                     | `components`, `angular` → `folder_angular`                                                                 |
| `ember`                   | `gjs`, `gts`, `hbs` → `ember`                                                                                                                                                         | `components`, `ember` → `folder_ember`                                                                     |
| `rxjs`                    | `rxjs.*` → `rxjs`; `observable`/`observer`/`operator`/`scheduler`/`subject`/`subscription` `.*` → matching `rxjs-<concept>` variant (35 suffixes across `ts`/`tsx`/`js`/`jsx`/`tsrx`) | `rxjs`, `operators`, `observables`, `observers`, `schedulers`, `subjects`, `subscriptions` → `folder_rxjs` |
| `astro`                   | `astro` → `astro` (existing)                                                                                                                                                          | `components`, `astro` → `folder_astro`                                                                     |

Default active packs stays `["nest"]`; `nest`, `tanstack`, and framework
packs are opt-in. Defaults include `.jsx` → `react`, `.tsx` →
`react-typescript`, `.svelte` → `svelte`, `.vue` → `vue`, `.astro` →
`astro`, and `.tsrx` + languageId `tsrx` → `tsrx`. A framework pack
overrides `.jsx`/`.tsx`/`.tsrx` for its workspace so Solid/Qwik/Preact/Vue
projects do not show React icons. Folder mappings use exact basenames and
automatically pair with `_open` variants; file rules stay workspace-wide
(no path/glob scoping).

RxJS ships a base icon plus six concept colour variants (`rxjs-observable`,
`rxjs-observer`, `rxjs-operator`, `rxjs-scheduler`, `rxjs-subject`,
`rxjs-subscription`); the `rxjs` pack maps `*.rxjs.{ts,tsx,js,jsx,tsrx}` to
the base and `*.<concept>.{ts,tsx,js,jsx,tsrx}` to the matching variant, with
concept folders mapped to `folder_rxjs`.

### `charmed.ico.iconPacks`

Define custom packs or override built-in packs. Packs can extend another
pack and expose `icons` and `associations`:

```jsonc
{
  "charmed.ico.iconPacks": {
    "my-preact": {
      "extends": "react",
      "icons": {
        "preact": "assets/preact.svg",
        "preact-typescript": "assets/preact-ts.svg",
      },
      "associations": {
        "languages": { "javascriptreact": "preact" },
        "extensions": { "jsx": "preact", "tsx": "preact-typescript" },
        "folders": { "components": "folder_preact" },
      },
    },
  },
}
```

- `extends` (optional): parent pack name; parent mappings apply first, then
  this pack overrides them. Cycles are rejected with a diagnostic.
- `icons` (optional): pack-scoped custom icons, same path/object format as
  `customIcons`; only materialized while the pack is active.
- `associations` (optional): `languages`, `extensions`, `files`, `folders`
  maps using the same keys as `charmed.ico.associations.*`.

## Diagnostics

Invalid pack names, cycles, missing icon paths, unsupported extensions and
unknown icon references are skipped without breaking the theme. Aggregated
warnings appear once and are written to the **Charmed Icons** output channel.

## Folder vs path scoping

Folder-name associations (`"components": "folder_react"`) are
supported per pack. Scoping files _under a folder path_ (for example
`apps/web/**` to a pack) is not possible in VS Code's file icon theme API;
use workspace settings or separate VS Code profiles for project-level
scoping.
