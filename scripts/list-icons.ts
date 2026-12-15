import { readdir } from "node:fs/promises";
import { join } from "node:path";

// Recursively list icons/**/*.svg as posix-style paths relative to icons/,
// e.g. "nest/controller.svg" or "folder_game.svg". Joining the segments
// with "-" reproduces the registry key ("nest-controller").
export async function listIconPaths(dir = "icons", prefix = ""): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const paths: string[] = [];
  for (const entry of entries) {
    const path = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      paths.push(...(await listIconPaths(join(dir, entry.name), path)));
    } else if (entry.name.endsWith(".svg")) {
      paths.push(path);
    }
  }
  return paths.sort();
}
