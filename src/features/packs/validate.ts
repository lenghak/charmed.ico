import type { CustomIconSpec, PackAssociations, PackDiagnostic } from "~/shared/types";
import { extname } from "node:path";

const allowedExtensions = new Set([".svg", ".png"]);

export function validateCustomIconSpec(
  name: string,
  spec: CustomIconSpec,
  source: string,
  diagnostics: PackDiagnostic[],
) {
  const rawPaths = typeof spec === "string" ? [spec] : [spec?.path, spec?.openPath];
  if (
    typeof spec === "object" &&
    spec !== null &&
    spec.openPath === undefined &&
    spec.path === undefined
  ) {
    diagnostics.push({
      level: "warn",
      source,
      message: `custom icon "${name}" is missing a path`,
    });
    return;
  }
  for (const rawPath of rawPaths) {
    if (rawPath === undefined) {
      continue;
    }
    const trimmed = rawPath.trim();
    if (trimmed.length === 0) {
      diagnostics.push({
        level: "warn",
        source,
        message: `custom icon "${name}" has an empty path`,
      });
      continue;
    }
    const extension = extname(trimmed).toLowerCase();
    if (!allowedExtensions.has(extension)) {
      diagnostics.push({
        level: "warn",
        source,
        message: `custom icon "${name}" expects a .svg or .png path (got "${rawPath}")`,
      });
    }
  }
}

export function validatePackIconReferences(
  source: string,
  associations: PackAssociations | undefined,
  knownKeys: Set<string>,
  diagnostics: PackDiagnostic[],
) {
  if (!associations) {
    return;
  }
  const maps = [
    ["languages", associations.languages],
    ["extensions", associations.extensions],
    ["files", associations.files],
    ["folders", associations.folders],
  ] as const;
  for (const [kind, map] of maps) {
    if (!map) {
      continue;
    }
    for (const [pattern, iconKey] of Object.entries(map)) {
      if (!knownKeys.has(iconKey)) {
        diagnostics.push({
          level: "warn",
          source,
          message: `unknown icon "${iconKey}" referenced for ${kind} "${pattern}"`,
        });
      }
    }
  }
}
