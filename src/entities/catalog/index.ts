import type { IconEntry } from "~/shared/types";
import { iconManifest } from "./manifest";

export { baseAssociations, defaultConfig } from "./defaults";
export { fileExtensions, fileIcons, fileNames, languageIds } from "./fileIcons";
export { folderIcons, folderNames } from "./folderIcons";
export { iconManifest } from "./manifest";

export function listIcons(): IconEntry[] {
  return Object.entries(iconManifest)
    .map(([key, path]) => ({ key, path }))
    .sort((a, b) => a.key.localeCompare(b.key));
}
