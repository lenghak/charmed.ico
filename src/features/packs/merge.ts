import type { Associations, IconPackDefinition, PackAssociations } from "~/shared/types";

export function cloneAssociations(source: Associations): Associations {
  return {
    languageIds: { ...source.languageIds },
    fileExtensions: { ...source.fileExtensions },
    fileNames: { ...source.fileNames },
    folderNames: { ...source.folderNames },
  };
}

export function mergeAssociationMaps(target: Associations, patch?: Partial<Associations>) {
  if (!patch) {
    return;
  }
  if (patch.languageIds) {
    Object.assign(target.languageIds, patch.languageIds);
  }
  if (patch.fileExtensions) {
    Object.assign(target.fileExtensions, patch.fileExtensions);
  }
  if (patch.fileNames) {
    Object.assign(target.fileNames, patch.fileNames);
  }
  if (patch.folderNames) {
    Object.assign(target.folderNames, patch.folderNames);
  }
}

export function applyPackAssociations(target: Associations, patch?: PackAssociations) {
  if (!patch) {
    return;
  }
  if (patch.languages) {
    Object.assign(target.languageIds, patch.languages);
  }
  if (patch.extensions) {
    Object.assign(target.fileExtensions, patch.extensions);
  }
  if (patch.files) {
    Object.assign(target.fileNames, patch.files);
  }
  if (patch.folders) {
    Object.assign(target.folderNames, patch.folders);
  }
}

export function mergePackAssociations(
  base?: PackAssociations,
  patch?: PackAssociations,
): PackAssociations | undefined {
  if (!base && !patch) {
    return undefined;
  }
  const merged: PackAssociations = {};
  const languages = { ...base?.languages, ...patch?.languages };
  const extensions = { ...base?.extensions, ...patch?.extensions };
  const files = { ...base?.files, ...patch?.files };
  const folders = { ...base?.folders, ...patch?.folders };
  if (Object.keys(languages).length > 0) {
    merged.languages = languages;
  }
  if (Object.keys(extensions).length > 0) {
    merged.extensions = extensions;
  }
  if (Object.keys(files).length > 0) {
    merged.files = files;
  }
  if (Object.keys(folders).length > 0) {
    merged.folders = folders;
  }
  return merged;
}

export function mergePackDefinitionPair(
  base?: IconPackDefinition,
  patch?: IconPackDefinition,
): IconPackDefinition {
  if (!base && !patch) {
    return {};
  }
  const merged: IconPackDefinition = {};
  const extendsPack = patch?.extends ?? base?.extends;
  if (extendsPack !== undefined) {
    merged.extends = extendsPack;
  }
  const icons = { ...base?.icons, ...patch?.icons };
  if (Object.keys(icons).length > 0) {
    merged.icons = icons;
  }
  const associations = mergePackAssociations(base?.associations, patch?.associations);
  if (associations) {
    merged.associations = associations;
  }
  return merged;
}

export function mergePackDefinitions(
  builtins: Record<string, IconPackDefinition>,
  userPacks?: Record<string, IconPackDefinition>,
  workspacePacks?: Record<string, IconPackDefinition>,
): Record<string, IconPackDefinition> {
  const names = new Set([
    ...Object.keys(builtins),
    ...Object.keys(userPacks ?? {}),
    ...Object.keys(workspacePacks ?? {}),
  ]);
  const merged: Record<string, IconPackDefinition> = {};
  for (const name of names) {
    let definition = mergePackDefinitionPair(builtins[name], userPacks?.[name]);
    if (workspacePacks?.[name]) {
      definition = mergePackDefinitionPair(definition, workspacePacks[name]);
    }
    merged[name] = definition;
  }
  return merged;
}
