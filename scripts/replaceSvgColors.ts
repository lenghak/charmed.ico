import type { Palette } from "./palettes";
import { basePalette } from "./palettes";

// Solid uses the official dark artwork except its white ribbon maps to the
// Charmed `white` token. Those tokens need path-aware handling because
// `solidSecondary` shares #BEBED1 with `white` and `grayFolderAlt`.
const SOLID_ASSET_PATHS = new Set([
  "folders/solid.svg",
  "folders/solidOpen.svg",
  "frameworks/solid.svg",
]);
const SOLID_PRIMARY_PLACEHOLDER = "__solidPrimary__";
const SOLID_SECONDARY_PLACEHOLDER = "__solidSecondary__";

export function replaceSvgColors(
  content: string,
  palette: Partial<Palette>,
  iconPath?: string,
): string {
  const isSolid = iconPath !== undefined && SOLID_ASSET_PATHS.has(iconPath);
  if (isSolid) {
    content = content
      .replaceAll(basePalette.solidPrimary, SOLID_PRIMARY_PLACEHOLDER)
      .replaceAll(basePalette.solidSecondary, SOLID_SECONDARY_PLACEHOLDER);
  }

  for (const [key, value] of Object.entries(basePalette)) {
    if (content.includes(value) && key in palette) {
      content = content.replaceAll(value, palette[key as keyof Palette]!);
    }
  }

  if (isSolid) {
    content = content
      .replaceAll(SOLID_PRIMARY_PLACEHOLDER, palette.solidPrimary ?? basePalette.solidPrimary)
      .replaceAll(
        SOLID_SECONDARY_PLACEHOLDER,
        palette.solidSecondary ?? basePalette.solidSecondary,
      );
  }

  return content;
}
