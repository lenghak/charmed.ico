import { readFile } from "node:fs/promises";
import process from "node:process";
import { listIcons } from "../listIcons";
import { basePalette } from "../palettes";

// Technical validation for icons/**/*.svg (grouped by folder). Design rules live in docs/icondesign.md;
// this script only enforces machine-checkable structure/colour rules.
// Errors fail the check; warnings flag complexity for human review.

const paletteHexes = new Set(Object.values(basePalette).map((value) => value.toLowerCase()));

// Documented exceptions: non-palette hexes that render identically in all variants.
const NON_PALETTE_EXCEPTIONS = new Set([
  "tools/wally/wally.svg",
  "tools/wally/lock.svg",
  "tools/jenkins.svg",
  "tools/nginx.svg",
  "folders/nginx.svg",
  "folders/nginxOpen.svg",
  "tools/opentelemetry.svg",
  "tools/editorconfig.svg",
  "folders/editorconfig.svg",
  "folders/editorconfigOpen.svg",
]);

const ALLOWED_ELEMENTS = new Set([
  "svg",
  "path",
  "g",
  "defs",
  "clipPath",
  "circle",
  "rect",
  "mask",
  "title",
]);
const FORBIDDEN_ELEMENTS = new Set([
  "script",
  "image",
  "text",
  "foreignObject",
  "a",
  "animate",
  "set",
  "use",
]);
const HOUSE_STROKE_WIDTH = "1.5";

const errors: string[] = [];
const warnings: string[] = [];

function normalizeHex(value: string): string {
  const hex = value.toLowerCase();
  if (hex.length === 4) {
    return `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`;
  }
  return hex;
}

const filenames = listIcons().map((icon) => icon.path);

for (const filename of filenames) {
  const content = await readFile(`icons/${filename}`, "utf-8");
  const fail = (message: string) => errors.push(`${filename}: ${message}`);
  const warn = (message: string) => warnings.push(`${filename}: ${message}`);

  if (!content.includes("</svg>")) {
    fail("missing closing </svg>");
  }

  const rootTag = content.match(/<svg\b[^>]*>/)?.[0] ?? "";
  if (!rootTag) {
    fail("missing <svg> root element");
    continue;
  }
  const viewBox = rootTag.match(/\bviewBox="([^"]*)"/)?.[1];
  if (viewBox !== "0 0 16 16") {
    fail(`viewBox must be "0 0 16 16", got "${viewBox ?? "(missing)"}"`);
  }
  if (!/\bwidth="16"/.test(rootTag) || !/\bheight="16"/.test(rootTag)) {
    warn("root width/height are not both 16");
  }

  const elements = [...content.matchAll(/<([a-z][\w-]*)[\s>]/gi)].map((match) => match[1]);
  for (const element of elements) {
    if (FORBIDDEN_ELEMENTS.has(element)) {
      fail(`forbidden element <${element}>`);
    } else if (!ALLOWED_ELEMENTS.has(element)) {
      warn(`unusual element <${element}>`);
    }
  }
  if (
    /href\s*=\s*"https?:/i.test(content) ||
    /url\(\s*['"]?https?:/i.test(content) ||
    /javascript:/i.test(content)
  ) {
    fail("external or script reference");
  }

  // Mask/clip internals are construction, not painted colour/stroke/path counts.
  const painted = content
    .replace(/<defs>[\s\S]*?<\/defs>/g, "")
    .replace(/<mask[\s\S]*?<\/mask>/g, "");

  const colors = new Set<string>();
  for (const match of painted.matchAll(/\b(?:fill|stroke)\s*=\s*"([^"]+)"/g)) {
    const value = match[1];
    if (value === "none") {
      continue;
    }
    if (value.startsWith("#")) {
      const hex = normalizeHex(value);
      colors.add(hex);
      if (!paletteHexes.has(hex) && !NON_PALETTE_EXCEPTIONS.has(filename)) {
        fail(`non-palette colour ${value} (add a token to scripts/palettes.ts first)`);
      }
    } else if (!colors.has(value)) {
      colors.add(value);
      warn(`literal colour "${value}" is not remapped across variants`);
    }
  }
  if (colors.size > 3) {
    warn(`${colors.size} distinct colours (complexity review)`);
  }

  for (const match of painted.matchAll(/\bstroke-width\s*=\s*"([^"]+)"/g)) {
    if (match[1] !== HOUSE_STROKE_WIDTH) {
      warn(`stroke-width ${match[1]} differs from house standard ${HOUSE_STROKE_WIDTH}`);
    }
  }

  const pathCount = (painted.match(/<path[\s>]/g) ?? []).length;
  if (pathCount > 3) {
    warn(`${pathCount} paths (complexity review)`);
  }

  const ids = [...content.matchAll(/\bid\s*=\s*"([^"]+)"/g)].map((match) => match[1]);
  if (new Set(ids).size !== ids.length) {
    fail("duplicate id within file");
  } else if (ids.length > 0) {
    warn(`${ids.length} id(s) present; ids must be unique per rendered document`);
  }
}

if (warnings.length > 0) {
  console.warn(`Warnings (${warnings.length}):`);
  for (const warning of warnings) {
    console.warn(`  ${warning}`);
  }
}

if (errors.length > 0) {
  console.error(`Errors (${errors.length}):`);
  for (const error of errors) {
    console.error(`  ${error}`);
  }
  process.exit(1);
}

console.log(`Checked ${filenames.length} icons: no errors, ${warnings.length} warning(s).`);
