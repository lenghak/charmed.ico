import type { Palette } from "./palettes";
import type { IconDefinitions } from "~/shared/types";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { TinyColor } from "@ctrl/tinycolor";
import { resolveIconConfig } from "~/features/packs";
import { IconVariant } from "~/shared/constants";
import { createTheme } from "~/shared/theme";
import { listIcons } from "./listIcons";
import { basePalette, lightPalette, softPalette } from "./palettes";

const icons = listIcons();
const iconPaths = icons.map((icon) => icon.path);

function replaceSvgColors(content: string, palette: Partial<Palette>): string {
  for (const [key, value] of Object.entries(basePalette)) {
    if (content.includes(value) && key in palette) {
      content = content.replaceAll(value, palette[key as keyof Palette]!);
    }
  }
  return content;
}

async function applyPalette(variant: IconVariant, palette: Partial<Palette>) {
  return Promise.all(
    iconPaths.map(async (path) => {
      const content = await readFile(join("dist", "themes", variant, "icons", path), "utf-8");
      const modified = replaceSvgColors(content, palette);

      await writeFile(join("dist", "themes", variant, "icons", path), modified, "utf-8");
    }),
  );
}

async function generateIconVariant(variant: IconVariant, palette: Partial<Palette>) {
  await rm(join("dist", "themes", variant), { recursive: true, force: true });
  await mkdir(join("dist", "themes", variant, "icons"), { recursive: true });
  await cp("icons", join("dist", "themes", variant, "icons"), { recursive: true });

  await applyPalette(variant, palette);
}

async function createThemeFiles() {
  const iconDefinitions = icons.reduce<IconDefinitions>((acc, icon) => {
    acc[icon.key] = { iconPath: `./icons/${icon.path}` };
    return acc;
  }, {});

  const iconDefinitionsJson = JSON.stringify(iconDefinitions);
  const resolvedDefaults = resolveIconConfig({ user: {}, workspace: {} });
  const baseThemeJson = JSON.stringify(createTheme(resolvedDefaults, iconDefinitions));

  for (const variant of Object.values(IconVariant)) {
    await writeFile(
      join("dist", "themes", variant, "iconDefinitions.json"),
      iconDefinitionsJson,
      "utf-8",
    );
    await writeFile(join("dist", "themes", variant, "theme.json"), baseThemeJson, "utf-8");
  }
}

function createPalette(colorProcessor: (color: string) => string) {
  return Object.entries(basePalette).reduce<Partial<Palette>>((acc, [key, value]) => {
    acc[key as keyof Palette] = colorProcessor(value);
    return acc;
  }, {});
}

await Promise.all([
  generateIconVariant(IconVariant.Base, basePalette),
  generateIconVariant(IconVariant.Light, lightPalette),
  generateIconVariant(IconVariant.Soft, softPalette),
  generateIconVariant(
    IconVariant.Warm,
    createPalette((color) => {
      return new TinyColor(color).mix("#ff4400", 7).toHexString();
    }),
  ),
]);

await createThemeFiles();
