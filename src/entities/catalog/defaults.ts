import type { Config } from "~/shared/types";
import { DEFAULT_ACTIVE_PACKS } from "~/shared/constants";
import { fileExtensions, fileNames, languageIds } from "./fileIcons";
import { folderNames } from "./folderIcons";

export const baseAssociations: Config["associations"] = {
  languageIds: { ...languageIds },
  fileExtensions: { ...fileExtensions },
  fileNames: { ...fileNames },
  folderNames: { ...folderNames },
};

export const defaultConfig: Config = {
  hidesExplorerArrows: false,
  outlineFolders: "when-expanded",
  customIcons: {},
  activeIconPacks: [...DEFAULT_ACTIVE_PACKS],
  iconPacks: {},
  associations: {
    languageIds: { ...languageIds },
    fileExtensions: { ...fileExtensions },
    fileNames: { ...fileNames },
    folderNames: { ...folderNames },
  },
};
