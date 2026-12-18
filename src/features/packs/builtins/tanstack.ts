import type { IconPackDefinition } from "~/shared/types";

const productIds = [
  "ai",
  "charts",
  "cli",
  "config",
  "create-tsrouter-app",
  "db",
  "devtools",
  "form",
  "highlight",
  "hotkeys",
  "intent",
  "markdown",
  "mcp",
  "oracles",
  "pacer",
  "query",
  "ranger",
  "react-charts",
  "redact",
  "router",
  "start",
  "store",
  "table",
  "virtual",
  "workflow",
] as const;

const codeExtensions = ["ts", "tsx", "js", "jsx"] as const;

const extensions: Record<string, string> = {};
for (const product of productIds) {
  for (const extension of codeExtensions) {
    extensions[`${product}.${extension}`] = `tanstack-${product}`;
  }
}

export const tanstackPack: IconPackDefinition = {
  associations: {
    extensions,
  },
};
