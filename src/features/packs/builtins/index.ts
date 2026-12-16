import type { IconPackDefinition } from "~/shared/types";
import { nestPack } from "./nest";

export const builtInPacks: Record<string, IconPackDefinition> = {
  nest: nestPack,
};
