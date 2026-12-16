import type { OutputChannel } from "vscode";
import type { PackDiagnostic } from "~/shared/types";
import { window } from "vscode";

let channel: OutputChannel | undefined;

export function reportDiagnostics(diagnostics: PackDiagnostic[]) {
  if (diagnostics.length === 0) {
    return;
  }

  channel ??= window.createOutputChannel("Charmed Icons");
  channel.clear();
  for (const diagnostic of diagnostics) {
    channel.appendLine(`[${diagnostic.level}] ${diagnostic.source}: ${diagnostic.message}`);
  }

  void window.showWarningMessage(
    `Charmed Icons: ${diagnostics.length} configuration warning(s). See the "Charmed Icons" output channel.`,
  );
}
