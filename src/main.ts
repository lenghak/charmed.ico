import type { ExtensionContext } from "vscode";
import { workspace } from "vscode";
import { CONFIG_ROOT } from "~/shared/constants";
import { isFreshInstall, promptReload } from "~/shared/interactions";
import { isDefaultConfig, queueSyncThemes, requestThemeSync } from "./app/sync";

export async function activate(context: ExtensionContext) {
  if ((await isFreshInstall(context)) && !isDefaultConfig()) {
    await queueSyncThemes(context);
    await promptReload();
  }

  context.subscriptions.push(
    workspace.onDidChangeConfiguration(async (event) => {
      if (event.affectsConfiguration(CONFIG_ROOT)) {
        await requestThemeSync(context);
        await promptReload();
      }
    }),
  );
}
