import type { ExtensionContext } from "vscode";
import type { IconVariant } from "~/shared/constants";
import type { CustomIconSpec, IconDefinitions, PackDiagnostic } from "~/shared/types";
import { extname } from "node:path";
import { Uri, workspace } from "vscode";
import { isAllowedIconPath, resolveCustomIconUri } from "./paths";

interface MaterializedIcons {
  definitions: IconDefinitions;
  diagnostics: PackDiagnostic[];
}

export async function materializeCustomIcons(
  context: ExtensionContext,
  variant: IconVariant,
  customIcons: Record<string, CustomIconSpec> | undefined,
  folderIconNames: Set<string> = new Set(),
): Promise<MaterializedIcons> {
  const diagnostics: PackDiagnostic[] = [];
  const definitions: IconDefinitions = {};
  const entries = Object.entries(customIcons ?? {});
  const customDir = Uri.joinPath(
    context.extensionUri,
    "dist",
    "themes",
    variant,
    "icons",
    "custom",
  );

  await workspace.fs.delete(customDir, { recursive: true, useTrash: false }).then(
    () => undefined,
    () => undefined,
  );

  if (entries.length === 0) {
    return { definitions, diagnostics };
  }

  await workspace.fs.createDirectory(customDir);
  let index = 0;

  async function copyIcon(name: string, suffix: string, rawPath: string) {
    const sourcePath = rawPath.trim();
    if (!isAllowedIconPath(sourcePath)) {
      diagnostics.push({
        level: "warn",
        source: `custom:${name}`,
        message: `skipping icon (expected .svg or .png path: "${rawPath}")`,
      });
      return undefined;
    }
    const sourceUri = await resolveCustomIconUri(sourcePath);
    if (!sourceUri) {
      diagnostics.push({
        level: "warn",
        source: `custom:${name}`,
        message: `skipping icon (path not found: "${rawPath}")`,
      });
      return undefined;
    }
    const data = await workspace.fs.readFile(sourceUri).then(
      (value) => value,
      () => undefined,
    );
    if (!data) {
      diagnostics.push({
        level: "warn",
        source: `custom:${name}`,
        message: `skipping icon (could not read file: "${rawPath}")`,
      });
      return undefined;
    }

    const safeName = name.replace(/[^\w-]+/g, "_") || "icon";
    const extension = extname(sourcePath).toLowerCase();
    const fileName = `${index}-${safeName}${suffix}${extension}`;
    index += 1;
    await workspace.fs.writeFile(Uri.joinPath(customDir, fileName), data);
    return `./icons/custom/${fileName}`;
  }

  for (const [name, rawSpec] of entries) {
    const spec = typeof rawSpec === "string" ? { path: rawSpec } : rawSpec;
    const sourcePath = spec?.path?.trim();
    if (!sourcePath) {
      diagnostics.push({
        level: "warn",
        source: `custom:${name}`,
        message: "skipping icon (missing path)",
      });
      continue;
    }

    const iconPath = await copyIcon(name, "", sourcePath);
    if (!iconPath) {
      continue;
    }
    definitions[name] = { iconPath };

    const openPath = spec.openPath?.trim();
    if (openPath) {
      const expandedIconPath = await copyIcon(name, "Open", openPath);
      if (expandedIconPath) {
        definitions[`${name}_open`] = { iconPath: expandedIconPath };
      }
    }

    if (folderIconNames.has(name) && !definitions[`${name}_open`]) {
      definitions[`${name}_open`] = { iconPath };
      diagnostics.push({
        level: "warn",
        source: `custom:${name}`,
        message: "folder icon has no openPath; expanded state reuses the closed icon",
      });
    }
  }

  if (Object.keys(definitions).length === 0) {
    await workspace.fs.delete(customDir, { recursive: true, useTrash: false }).then(
      () => undefined,
      () => undefined,
    );
  }

  return { definitions, diagnostics };
}
