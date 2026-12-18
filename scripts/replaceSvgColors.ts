import type { Palette } from "./palettes";
import { basePalette } from "./palettes";

export function replaceSvgColors(content: string, palette: Partial<Palette>): string {
  for (const [key, value] of Object.entries(basePalette)) {
    if (content.includes(value) && key in palette) {
      content = content.replaceAll(value, palette[key as keyof Palette]!);
    }
  }
  return content;
}
