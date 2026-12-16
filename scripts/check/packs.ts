import { listIcons } from "../listIcons";
import process from "node:process";
import { builtInPacks } from "~/features/packs";
import { DEFAULT_ACTIVE_PACKS } from "~/shared/constants";

const iconKeys = new Set(listIcons().map((icon) => icon.key));
const errors: string[] = [];

function checkExtends(name: string, stack: string[] = []) {
  if (stack.includes(name)) {
    errors.push(`pack "${name}": circular extends chain (${[...stack, name].join(" -> ")})`);
    return;
  }
  const definition = builtInPacks[name];
  if (!definition) {
    errors.push(`pack "${name}": missing built-in definition`);
    return;
  }
  if (definition.extends) {
    if (!builtInPacks[definition.extends]) {
      errors.push(`pack "${name}": extends unknown pack "${definition.extends}"`);
    } else {
      checkExtends(definition.extends, [...stack, name]);
    }
  }
}

for (const name of Object.keys(builtInPacks)) {
  checkExtends(name);
  const associations = builtInPacks[name]?.associations;
  if (!associations) {
    continue;
  }
  const maps = [
    ["languages", associations.languages],
    ["extensions", associations.extensions],
    ["files", associations.files],
    ["folders", associations.folders],
  ] as const;
  for (const [kind, map] of maps) {
    if (!map) {
      continue;
    }
    for (const [pattern, iconKey] of Object.entries(map)) {
      if (!iconKeys.has(iconKey)) {
        errors.push(`pack "${name}": unknown icon "${iconKey}" for ${kind} "${pattern}"`);
      }
    }
  }
}

for (const name of DEFAULT_ACTIVE_PACKS) {
  if (!builtInPacks[name]) {
    errors.push(`default active pack "${name}" is not a built-in pack`);
  }
}

if (errors.length > 0) {
  console.error(`Pack check failed (${errors.length}):`);
  for (const error of errors) {
    console.error(`  ${error}`);
  }
  process.exit(1);
}

console.log(
  `Packs OK: ${Object.keys(builtInPacks).length} built-in pack(s), default [${DEFAULT_ACTIVE_PACKS.join(", ")}].`,
);
