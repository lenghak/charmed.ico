import type { IconPackDefinition } from "~/shared/types";
import { nestPack } from "./nest";
import { tanstackPack } from "./tanstack";

export const builtInPacks: Record<string, IconPackDefinition> = {
  nest: nestPack,
  tanstack: tanstackPack,
};
