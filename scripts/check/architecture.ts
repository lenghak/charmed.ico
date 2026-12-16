import type { IconEntry } from "~/shared/types";
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import process from "node:process";
import { listIcons } from "../listIcons";

const FOLDER_NAME = /^[a-z][a-zA-Z0-9]*$/;
const TS_FILE_NAME = /^[a-z][a-zA-Z0-9]*(?:\.test)?\.ts$/;
const SCAN_ROOTS = ["src", "scripts", "tests", "icons"];
const MAX_DEPTH: Record<string, number> = {
  src: 4,
  scripts: 4,
  tests: 4,
  icons: 4,
};

const errors: string[] = [];

async function walk(dir: string, depth: number, root: string) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const relative = join(dir, entry.name);
    if (!entry.isDirectory()) {
      if (root !== "icons" && entry.name.endsWith(".ts") && !TS_FILE_NAME.test(entry.name)) {
        errors.push(`${relative}: TypeScript file name must be camelCase`);
      }
      continue;
    }
    if (!FOLDER_NAME.test(entry.name)) {
      errors.push(`${relative}: folder name "${entry.name}" must match /^[a-z][a-zA-Z0-9]*$/`);
    }
    if (depth > (MAX_DEPTH[root] ?? 4)) {
      errors.push(`${relative}: folder nesting too deep (max ${MAX_DEPTH[root]} levels)`);
    }
    await walk(relative, depth + 1, root);
  }
}

for (const root of SCAN_ROOTS) {
  await walk(root, 1, root);
}

const icons = listIcons();
const onDisk = new Set<string>();
async function collectIcons(dir: string, prefix = "") {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      await collectIcons(join(dir, entry.name), relative);
    } else if (entry.name.endsWith(".svg")) {
      onDisk.add(relative);
    }
  }
}
await collectIcons("icons");

const byPath = new Map(icons.map((icon: IconEntry) => [icon.path, icon.key]));
for (const path of onDisk) {
  if (!byPath.has(path)) {
    errors.push(`icons/${path}: missing from src/entities/catalog/manifest.ts`);
  }
}
for (const icon of icons) {
  if (!onDisk.has(icon.path)) {
    errors.push(`manifest key "${icon.key}" points to missing asset icons/${icon.path}`);
  }
}
for (const icon of icons) {
  const parts = icon.path.split("/");
  if (parts.length > 4) {
    errors.push(`icons/${icon.path}: asset path too deep (max 4 segments)`);
  }
}

if (errors.length > 0) {
  console.error(`Architecture check failed (${errors.length}):`);
  for (const error of errors) {
    console.error(`  ${error}`);
  }
  process.exit(1);
}

console.log(
  `Architecture OK: ${icons.length} manifest icons, ${onDisk.size} files, folder/file names and depth rules pass.`,
);
