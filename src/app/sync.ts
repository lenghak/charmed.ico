import type { ExtensionContext } from "vscode";
import type { Config, PackDiagnostic, ScopedConfig } from "~/shared/types";
import { Uri } from "vscode";
import { defaultConfig } from "~/entities/catalog";
import { materializeCustomIcons } from "~/features/custom";
import { resolveIconConfig } from "~/features/packs";
import { getScopedConfig } from "~/shared/config";
import { IconVariant } from "~/shared/constants";
import { getIconDefinitions } from "~/shared/definitions";
import { reportDiagnostics } from "~/shared/diagnostics";
import { writeJsonFile } from "~/shared/interactions";
import { createTheme } from "~/shared/theme";

function isDefaultPartial(partial: Partial<Config>): boolean {
  if (
    partial.hidesExplorerArrows !== undefined &&
    partial.hidesExplorerArrows !== defaultConfig.hidesExplorerArrows
  ) {
    return false;
  }
  if (
    partial.outlineFolders !== undefined &&
    partial.outlineFolders !== defaultConfig.outlineFolders
  ) {
    return false;
  }
  if (partial.customIcons && Object.keys(partial.customIcons).length > 0) {
    return false;
  }
  if (partial.iconPacks && Object.keys(partial.iconPacks).length > 0) {
    return false;
  }
  if (
    partial.activeIconPacks !== undefined &&
    JSON.stringify(partial.activeIconPacks) !== JSON.stringify(defaultConfig.activeIconPacks)
  ) {
    return false;
  }
  if (partial.associations) {
    for (const map of Object.values(partial.associations)) {
      if (Object.keys(map).length > 0) {
        return false;
      }
    }
  }
  return true;
}

export function isDefaultConfig(scoped: ScopedConfig = getScopedConfig()): boolean {
  return isDefaultPartial(scoped.user) && isDefaultPartial(scoped.workspace);
}

function dedupeDiagnostics(diagnostics: PackDiagnostic[]): PackDiagnostic[] {
  const seen = new Set<string>();
  return diagnostics.filter((diagnostic) => {
    const key = `${diagnostic.level}|${diagnostic.source}|${diagnostic.message}`;
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

export async function syncThemes(context: ExtensionContext) {
  const scoped = getScopedConfig();
  const resolved = resolveIconConfig(scoped);
  const folderIconNames = new Set(Object.values(resolved.associations.folderNames));

  const results = await Promise.all(
    Object.values(IconVariant).map(async (variant) => {
      const baseDefinitions = await getIconDefinitions(context, variant);
      const materialized = await materializeCustomIcons(
        context,
        variant,
        resolved.customIcons,
        folderIconNames,
      );
      const definitions = { ...baseDefinitions, ...materialized.definitions };
      const theme = createTheme(resolved, definitions);
      const path = Uri.joinPath(context.extensionUri, "dist", "themes", variant, "theme.json");
      await writeJsonFile(path, theme);
      return materialized.diagnostics;
    }),
  );

  const diagnostics = dedupeDiagnostics([...resolved.diagnostics, ...results.flat()]);
  reportDiagnostics(diagnostics);
}

let queue: Promise<void> = Promise.resolve();
let timer: ReturnType<typeof setTimeout> | undefined;
let waiters: Array<{ resolve: () => void; reject: (error: unknown) => void }> = [];

export async function queueSyncThemes(context: ExtensionContext): Promise<void> {
  const run = queue.then(
    () => syncThemes(context),
    () => syncThemes(context),
  );
  queue = run.catch(() => undefined);
  return run;
}

export function requestThemeSync(context: ExtensionContext): Promise<void> {
  if (timer) {
    clearTimeout(timer);
  }
  return new Promise<void>((resolve, reject) => {
    waiters.push({ resolve, reject });
    timer = setTimeout(() => {
      timer = undefined;
      const pending = waiters;
      waiters = [];
      void queueSyncThemes(context).then(
        () => {
          for (const waiter of pending) {
            waiter.resolve();
          }
        },
        (error) => {
          for (const waiter of pending) {
            waiter.reject(error);
          }
        },
      );
    }, 150);
  });
}
