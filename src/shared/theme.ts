import type { IconDefinitions, ResolvedIconConfig, VscTheme } from "~/shared/types";

export function createTheme(
  config: Pick<ResolvedIconConfig, "hidesExplorerArrows" | "outlineFolders" | "associations">,
  iconDefinitions: IconDefinitions,
): VscTheme {
  const { associations, outlineFolders, hidesExplorerArrows } = config;

  const folderNamesExpanded =
    outlineFolders !== "never" ? expanded(associations.folderNames) : associations.folderNames;

  return {
    hidesExplorerArrows,

    file: "_file",
    folder: outlineFolders === "always" ? "_folder_open" : "_folder",
    folderExpanded: outlineFolders !== "never" ? "_folder_open" : "_folder",
    rootFolder: outlineFolders === "always" ? "folder_source_open" : "folder_source",
    rootFolderExpanded: outlineFolders !== "never" ? "folder_source_open" : "folder_source",

    languageIds: associations.languageIds,
    fileExtensions: associations.fileExtensions,
    fileNames: associations.fileNames,

    folderNames: outlineFolders === "always" ? folderNamesExpanded : associations.folderNames,
    folderNamesExpanded,

    iconDefinitions,
  };
}

function expanded(folderNames: Record<string, string>) {
  const expandedFolderNames: Record<string, string> = {};
  for (const key in folderNames) {
    expandedFolderNames[key] = `${folderNames[key]}_open`;
  }
  return expandedFolderNames;
}
