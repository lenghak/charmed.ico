import type { ExtensionContext } from "vscode";
import type { IconDefinitions } from "~/types";
import type { IconVariant } from "~/constants";
import { extname, isAbsolute } from "node:path";
import { Uri, workspace } from "vscode";

const allowedExtensions = new Set([".svg", ".png"]);

async function resolveSourceUri(sourcePath: string): Promise<Uri | undefined> {
  if (isAbsolute(sourcePath)) {
    return Uri.file(sourcePath);
  }

  const relativePath = sourcePath.replaceAll("\\", "/");

  for (const folder of workspace.workspaceFolders ?? []) {
    const candidate = Uri.joinPath(folder.uri, relativePath);
    const exists = await workspace.fs.stat(candidate).then(
      () => true,
      () => false,
    );
    if (exists) {
      return candidate;
    }
  }

  return undefined;
}

export async function applyCustomIcons(
  context: ExtensionContext,
  variant: IconVariant,
  definitions: IconDefinitions,
  customIcons: Record<string, string> | undefined,
) {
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
    return;
  }

  await workspace.fs.createDirectory(customDir);
  let index = 0;

  for (const [name, rawSourcePath] of entries) {
    const sourcePath = rawSourcePath?.trim();
    const extension = sourcePath ? extname(sourcePath).toLowerCase() : "";
    if (!sourcePath || !allowedExtensions.has(extension)) {
      console.warn(`Charmed Icons: skipping custom icon "${name}" (expected a .svg or .png path).`);
      continue;
    }

    const sourceUri = await resolveSourceUri(sourcePath);
    if (!sourceUri) {
      console.warn(
        `Charmed Icons: skipping custom icon "${name}" (path not found: ${rawSourcePath}).`,
      );
      continue;
    }

    const data = await workspace.fs.readFile(sourceUri).then(
      (value) => value,
      () => undefined,
    );
    if (!data) {
      console.warn(`Charmed Icons: skipping custom icon "${name}" (could not read file).`);
      continue;
    }

    const safeName = name.replace(/[^\w-]+/g, "_") || "icon";
    const fileName = `${index}-${safeName}${extension}`;
    await workspace.fs.writeFile(Uri.joinPath(customDir, fileName), data);
    definitions[name] = { iconPath: `./icons/custom/${fileName}` };
    index += 1;
  }

  if (index === 0) {
    await workspace.fs.delete(customDir, { recursive: true, useTrash: false }).then(
      () => undefined,
      () => undefined,
    );
  }
}
