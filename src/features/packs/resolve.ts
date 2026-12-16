import type {
  Associations,
  CustomIconSpec,
  IconPackDefinition,
  PackDiagnostic,
  ResolvedIconConfig,
  ScopedConfig,
} from "~/shared/types";
import { baseAssociations, defaultConfig, iconManifest } from "~/entities/catalog";
import { DEFAULT_ACTIVE_PACKS } from "~/shared/constants";
import { builtInPacks } from "./builtins";
import {
  applyPackAssociations,
  cloneAssociations,
  mergeAssociationMaps,
  mergePackDefinitionPair,
  mergePackDefinitions,
} from "./merge";
import { validateCustomIconSpec, validatePackIconReferences } from "./validate";

function expandPack(
  name: string,
  definitions: Record<string, IconPackDefinition>,
  diagnostics: PackDiagnostic[],
  cache: Map<string, IconPackDefinition | undefined>,
  stack: Set<string> = new Set(),
): IconPackDefinition | undefined {
  if (cache.has(name)) {
    return cache.get(name);
  }
  const definition = definitions[name];
  if (!definition) {
    diagnostics.push({
      level: "warn",
      source: "packs",
      message: `unknown icon pack "${name}" ignored`,
    });
    cache.set(name, undefined);
    return undefined;
  }
  if (stack.has(name)) {
    diagnostics.push({
      level: "error",
      source: `pack:${name}`,
      message: `circular pack extends chain involving "${name}"`,
    });
    return undefined;
  }

  let parent: IconPackDefinition | undefined;
  if (definition.extends) {
    const nextStack = new Set(stack);
    nextStack.add(name);
    parent = expandPack(definition.extends, definitions, diagnostics, cache, nextStack);
  }
  if (definition.extends && !parent) {
    diagnostics.push({
      level: "warn",
      source: `pack:${name}`,
      message: `parent pack "${definition.extends}" could not be resolved; applying "${name}" without it`,
    });
  }

  const resolved = mergePackDefinitionPair(parent, definition);
  cache.set(name, resolved);
  return resolved;
}

export function resolveIconConfig(
  scoped: ScopedConfig,
  builtins: Record<string, IconPackDefinition> = builtInPacks,
): ResolvedIconConfig {
  const diagnostics: PackDiagnostic[] = [];
  const user = scoped.user;
  const workspaceConfig = scoped.workspace;

  const associations: Associations = cloneAssociations(baseAssociations);
  const customIcons: Record<string, CustomIconSpec> = {};

  const packDefinitions = mergePackDefinitions(builtins, user.iconPacks, workspaceConfig.iconPacks);

  const activeIconPacks = workspaceConfig.activeIconPacks ??
    user.activeIconPacks ?? [...DEFAULT_ACTIVE_PACKS];

  const cache = new Map<string, IconPackDefinition | undefined>();
  const appliedPacks: Array<{ name: string; pack: IconPackDefinition }> = [];

  for (const name of activeIconPacks) {
    const pack = expandPack(name, packDefinitions, diagnostics, cache);
    if (!pack) {
      continue;
    }
    appliedPacks.push({ name, pack });
    for (const [iconName, spec] of Object.entries(pack.icons ?? {})) {
      validateCustomIconSpec(iconName, spec, `pack:${name}`, diagnostics);
      customIcons[iconName] = spec;
    }
    applyPackAssociations(associations, pack.associations);
  }

  const customScopes = [
    ["user", user],
    ["workspace", workspaceConfig],
  ] as const;
  for (const [scopeName, scopeConfig] of customScopes) {
    for (const [iconName, spec] of Object.entries(scopeConfig.customIcons ?? {})) {
      validateCustomIconSpec(iconName, spec, `${scopeName}:customIcons`, diagnostics);
      customIcons[iconName] = spec;
    }
  }

  mergeAssociationMaps(associations, user.associations);
  mergeAssociationMaps(associations, workspaceConfig.associations);

  const knownKeys = new Set([...Object.keys(iconManifest), ...Object.keys(customIcons)]);
  for (const { name, pack } of appliedPacks) {
    validatePackIconReferences(`pack:${name}`, pack.associations, knownKeys, diagnostics);
  }

  return {
    hidesExplorerArrows:
      workspaceConfig.hidesExplorerArrows ??
      user.hidesExplorerArrows ??
      defaultConfig.hidesExplorerArrows,
    outlineFolders:
      workspaceConfig.outlineFolders ?? user.outlineFolders ?? defaultConfig.outlineFolders,
    associations,
    customIcons,
    activeIconPacks,
    diagnostics,
  };
}
