import type { IconPackDefinition } from "~/shared/types";
import { frameworkPacks } from "./frameworks";
import { nestPack } from "./nest";
import { tanstackPack } from "./tanstack";

export const builtInPacks: Record<string, IconPackDefinition> = {
  nest: nestPack,
  tanstack: tanstackPack,
  ...frameworkPacks,
};
