import type { ExtensionContext } from "vscode";
import { workspace } from "vscode";
import { isDefaultConfig, queueSyncThemes, requestThemeSync } from "./app/sync";
import { CONFIG_ROOT } from "~/shared/constants";
import { isFreshInstall, promptReload } from "~/shared/interactions";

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
