import type { Config, CustomIconSpec, IconPackDefinition, ScopedConfig } from "~/shared/types";
import { workspace } from "vscode";
import { CONFIG_ROOT, ConfigKey } from "~/shared/constants";

function readKey<T>(key: string, user: Partial<Config>, ws: Partial<Config>, field: keyof Config) {
  const inspected = workspace.getConfiguration(CONFIG_ROOT).inspect<T>(key);
  if (inspected?.globalValue !== undefined) {
    (user as Record<string, unknown>)[field] = inspected.globalValue;
  }
  if (inspected?.workspaceValue !== undefined) {
    (ws as Record<string, unknown>)[field] = inspected.workspaceValue;
  }
}

export function getScopedConfig(): ScopedConfig {
  const user: Partial<Config> = {};
  const ws: Partial<Config> = {};

  readKey<boolean>(ConfigKey.HidesExplorerArrows, user, ws, "hidesExplorerArrows");
  readKey<Config["outlineFolders"]>(ConfigKey.OutlineFolders, user, ws, "outlineFolders");
  readKey<Record<string, CustomIconSpec>>(ConfigKey.CustomIcons, user, ws, "customIcons");
  readKey<string[]>(ConfigKey.ActiveIconPacks, user, ws, "activeIconPacks");
  readKey<Record<string, IconPackDefinition>>(ConfigKey.IconPacks, user, ws, "iconPacks");

  const userAssociations: Config["associations"] = {
    languageIds: {},
    fileExtensions: {},
    fileNames: {},
    folderNames: {},
  };
  const wsAssociations: Config["associations"] = {
    languageIds: {},
    fileExtensions: {},
    fileNames: {},
    folderNames: {},
  };

  const config = workspace.getConfiguration(CONFIG_ROOT);
  const associationKeys = [
    [ConfigKey.AssociationsLanguages, "languageIds"],
    [ConfigKey.AssociationsExtensions, "fileExtensions"],
    [ConfigKey.AssociationsFiles, "fileNames"],
    [ConfigKey.AssociationsFolders, "folderNames"],
  ] as const;

  for (const [key, field] of associationKeys) {
    const inspected = config.inspect<Record<string, string>>(key);
    if (inspected?.globalValue) {
      userAssociations[field] = { ...inspected.globalValue };
    }
    if (inspected?.workspaceValue) {
      wsAssociations[field] = { ...inspected.workspaceValue };
    }
  }

  user.associations = userAssociations;
  ws.associations = wsAssociations;

  return { user, workspace: ws };
}
