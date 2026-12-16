import { extname, isAbsolute } from "node:path";
import { Uri, workspace } from "vscode";

const allowedExtensions = new Set([".svg", ".png"]);

export function isAllowedIconPath(sourcePath: string): boolean {
  return allowedExtensions.has(extname(sourcePath.trim()).toLowerCase());
}

export async function resolveCustomIconUri(sourcePath: string): Promise<Uri | undefined> {
  const trimmed = sourcePath.trim();
  if (trimmed.length === 0) {
    return undefined;
  }
  if (isAbsolute(trimmed)) {
    return Uri.file(trimmed);
  }

  const relativePath = trimmed.replaceAll("\\", "/");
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
