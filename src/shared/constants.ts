export const CONFIG_ROOT = "charmed.ico" as const;

export const DEFAULT_ACTIVE_PACKS = ["nest"] as const;

export enum ConfigKey {
  HidesExplorerArrows = "hidesExplorerArrows",
  OutlineFolders = "outlineFolders",
  CustomIcons = "customIcons",
  ActiveIconPacks = "activeIconPacks",
  IconPacks = "iconPacks",
  AssociationsLanguages = "associations.languages",
  AssociationsExtensions = "associations.extensions",
  AssociationsFiles = "associations.files",
  AssociationsFolders = "associations.folders",
}

export enum IconVariant {
  Base = "base",
  Light = "light",
  Soft = "soft",
  Warm = "warm",
}
