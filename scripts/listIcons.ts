import type { IconEntry } from "~/shared/types";
import { iconManifest } from "~/entities/catalog/manifest";

export function listIcons(): IconEntry[] {
  return Object.entries(iconManifest)
    .map(([key, path]) => ({ key, path }))
    .sort((a, b) => a.key.localeCompare(b.key));
}
