export type OutlineFolders = "when-expanded" | "always" | "never";

export interface CustomIconObject {
  path: string;
  openPath?: string;
}

export type CustomIconSpec = string | CustomIconObject;

export interface Associations {
  languageIds: Record<string, string>;
  fileExtensions: Record<string, string>;
  fileNames: Record<string, string>;
  folderNames: Record<string, string>;
}

export interface PackAssociations {
  languages?: Record<string, string>;
  extensions?: Record<string, string>;
  files?: Record<string, string>;
  folders?: Record<string, string>;
}

export interface IconPackDefinition {
  extends?: string;
  icons?: Record<string, CustomIconSpec>;
  associations?: PackAssociations;
}

export interface Config {
  hidesExplorerArrows: boolean;
  outlineFolders: OutlineFolders;
  customIcons: Record<string, CustomIconSpec>;
  activeIconPacks: string[];
  iconPacks: Record<string, IconPackDefinition>;
  associations: Associations;
}

export interface ScopedConfig {
  user: Partial<Config>;
  workspace: Partial<Config>;
}

export interface IconEntry {
  key: string;
  path: string;
}

export interface IconDefinitions {
  [key: string]: { iconPath: string };
}

export interface VscTheme {
  hidesExplorerArrows: boolean;
  file: string;
  folder: string;
  folderExpanded: string;
  rootFolder: string;
  rootFolderExpanded: string;
  languageIds: Record<string, string>;
  fileExtensions: Record<string, string>;
  fileNames: Record<string, string>;
  folderNames: Record<string, string>;
  folderNamesExpanded: Record<string, string>;
  iconDefinitions: IconDefinitions;
}

export interface PackDiagnostic {
  level: "warn" | "error";
  source: string;
  message: string;
}

export interface ResolvedIconConfig {
  hidesExplorerArrows: boolean;
  outlineFolders: OutlineFolders;
  associations: Associations;
  customIcons: Record<string, CustomIconSpec>;
  activeIconPacks: string[];
  diagnostics: PackDiagnostic[];
}
