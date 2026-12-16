import type { Palette } from "./palettes";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import process from "node:process";
import { TinyColor } from "@ctrl/tinycolor";
import { folderIcons } from "~/entities/catalog/folderIcons";
import { resolveIconConfig } from "~/features/packs";
import { listIcons } from "./listIcons";
import { basePalette, lightPalette, softPalette } from "./palettes";

// Generate the Zed icon theme extension under zed/ from the same sources
// as the VS Code theme: icons/**/*.svg grouped by folder, the file/folder
// registries, and the palette tokens. Registry keys stay hyphenated
// (folder segments joined with "-"); Zed matches associations by exact
// filename (file_stems + full-name suffixes) and by extension suffix.
// languageIds associations have no Zed equivalent and are dropped —
// the same files are still reached via their names/extensions.

function replaceSvgColors(content: string, palette: Partial<Palette>): string {
  for (const [key, value] of Object.entries(basePalette)) {
    if (content.includes(value) && key in palette) {
      content = content.replaceAll(value, palette[key as keyof Palette]!);
    }
  }
  return content;
}

function createPalette(colorProcessor: (color: string) => string): Partial<Palette> {
  return Object.entries(basePalette).reduce<Partial<Palette>>((acc, [key, value]) => {
    acc[key as keyof Palette] = colorProcessor(value);
    return acc;
  }, {});
}

const variants = [
  { name: "Charmed", appearance: "dark", dir: "base", palette: basePalette as Partial<Palette> },
  { name: "Charmed Light", appearance: "light", dir: "light", palette: lightPalette },
  { name: "Charmed Soft", appearance: "dark", dir: "soft", palette: softPalette },
  {
    name: "Charmed Warm",
    appearance: "dark",
    dir: "warm",
    palette: createPalette((color) => {
      return new TinyColor(color).mix("#ff4400", 7).toHexString();
    }),
  },
] as const;

const icons = listIcons();
const pathByKey = new Map(icons.map((icon) => [icon.key, icon.path]));

const errors: string[] = [];
function requirePath(key: string): string {
  const path = pathByKey.get(key);
  if (!path) {
    errors.push(`no icon file for registry key "${key}"`);
    return `${key}.svg`;
  }
  return path;
}

// Associations (identical for every variant; only icon paths differ).
const resolvedDefaults = resolveIconConfig({ user: {}, workspace: {} });
const fileStems: Record<string, string> = {};
const fileSuffixes: Record<string, string> = {};
for (const name of Object.keys(resolvedDefaults.associations.fileNames).sort()) {
  const key = resolvedDefaults.associations.fileNames[name]!;
  requirePath(key);
  fileStems[name] = key;
  fileSuffixes[name] = key;
}
for (const extension of Object.keys(resolvedDefaults.associations.fileExtensions).sort()) {
  const key = resolvedDefaults.associations.fileExtensions[extension]!;
  requirePath(key);
  fileSuffixes[extension] = key;
}

const namedDirectoryIcons = (
  dir: string,
): Record<string, { collapsed: string; expanded: string }> => {
  const named: Record<string, { collapsed: string; expanded: string }> = {};
  for (const key of Object.keys(folderIcons).sort()) {
    // Folder registry keys resolve to <key>.svg or folder_<key>.svg.
    const collapsedRel = pathByKey.get(key) ?? pathByKey.get(`folder_${key}`) ?? requirePath(key);
    const expandedRel =
      pathByKey.get(`${key}_open`) ?? pathByKey.get(`folder_${key}_open`) ?? collapsedRel;
    const collapsed = `./icons/${dir}/${collapsedRel}`;
    const expanded = `./icons/${dir}/${expandedRel}`;
    for (const folderName of folderIcons[key]!) {
      named[folderName] = { collapsed, expanded };
    }
  }
  return named;
};

await rm(join("zed", "icons"), { recursive: true, force: true });
await mkdir(join("zed", "icon_themes"), { recursive: true });

for (const variant of variants) {
  for (const icon of icons) {
    const content = await readFile(join("icons", icon.path), "utf-8");
    const target = join("zed", "icons", variant.dir, icon.path);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, replaceSvgColors(content, variant.palette), "utf-8");
  }
}

const themes = variants.map((variant) => {
  const fileIconsForVariant: Record<string, { path: string }> = {};
  for (const icon of icons) {
    fileIconsForVariant[icon.key] = { path: `./icons/${variant.dir}/${icon.path}` };
  }
  fileIconsForVariant.default = { path: `./icons/${variant.dir}/${requirePath("_file")}` };
  return {
    name: variant.name,
    appearance: variant.appearance,
    directory_icons: {
      collapsed: `./icons/${variant.dir}/${requirePath("_folder")}`,
      expanded: `./icons/${variant.dir}/${requirePath("_folder_open")}`,
    },
    named_directory_icons: namedDirectoryIcons(variant.dir),
    file_stems: fileStems,
    file_suffixes: fileSuffixes,
    file_icons: fileIconsForVariant,
  };
});

const content = {
  $schema: "https://zed.dev/schema/icon_themes/v0.3.0.json",
  name: "Charmed",
  author: "Lenghak",
  themes,
};
await writeFile(
  join("zed", "icon_themes", "charmed.json"),
  `${JSON.stringify(content, null, 2)}\n`,
  "utf-8",
);

const pkg = JSON.parse(await readFile("package.json", "utf-8")) as { version: string };
await writeFile(
  join("zed", "extension.toml"),
  [
    `id = "charmed-ico"`,
    `name = "Charmed"`,
    `version = "${pkg.version}"`,
    `schema_version = 1`,
    `authors = ["Lenghak"]`,
    `description = "Charming pastel file & folder icons for Zed (Base, Light, Soft, Warm)"`,
    `repository = "https://github.com/Lenghak/charmed.ico"`,
    "",
  ].join("\n"),
  "utf-8",
);

if (errors.length > 0) {
  console.error(`Errors (${errors.length}):`);
  for (const error of errors) {
    console.error(`  ${error}`);
  }
  process.exit(1);
}

console.log(
  `Wrote zed/icon_themes/charmed.json and ${icons.length * variants.length} icons (${variants.length} variants).`,
);
