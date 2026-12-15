# Charmed icon theme for Zed

The charmed.ico icon set as a [Zed](https://zed.dev) icon theme extension: file and folder icons from `icons/**/*.svg` with the same four palette variants as the VS Code extension (Base, Light, Soft, Warm).

## Install (dev extension)

1. Open Zed → command palette → **zed: extensions**
2. **Install Dev Extension** → select this `zed/` folder
3. Run **icon theme selector: toggle** and pick a Charmed variant (Charmed / Charmed Light / Charmed Soft / Charmed Warm)

## Regenerate

After changing icons, registries (`src/defaults/file/icons.ts`, `src/defaults/folder/icons.ts`), or palettes (`scripts/palettes.ts`):

```sh
bun run zed
```

This rewrites `zed/icon_themes/charmed.json`, `zed/extension.toml` (version synced from `package.json`), and the recolored icon copies under `zed/icons/<variant>/`. Commit the generated output together with the source change. `CHANGELOG.md` at the repo root stays Cog-owned — this folder has no separate changelog; releases follow `docs/release.md`.

## Notes

- Zed matches icons by exact filename and suffix, so VS Code `languageIds` associations have no equivalent and are dropped during generation (the same files are reached via their names/extensions).
- Folder icons use the `folder_*` set at the `icons/` root (collapsed + `_open` expanded pairs), registered in `named_directory_icons` by folder name.
- Publishing to the Zed extension registry is a separate step (a PR adding this as a submodule to `zed-industries/extensions`); dev-extension installs work today without it.
