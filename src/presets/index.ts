import type { DotfigConfig } from "../schema/config.js";
import { typescriptPreset } from "./typescript.js";
import { reactPreset } from "./react.js";
import { nodePreset } from "./node.js";

type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

const presets: Record<string, DeepPartial<DotfigConfig>> = {
  typescript: typescriptPreset,
  react: reactPreset,
  node: nodePreset,
};

export function getPreset(
  name: string,
): DeepPartial<DotfigConfig> | undefined {
  return presets[name];
}

function deepMerge<T extends Record<string, unknown>>(
  base: T,
  override: Record<string, unknown>,
): T {
  const result = { ...base };
  for (const key of Object.keys(override)) {
    const baseVal = result[key as keyof T];
    const overrideVal = override[key];
    if (
      baseVal &&
      typeof baseVal === "object" &&
      !Array.isArray(baseVal) &&
      overrideVal &&
      typeof overrideVal === "object" &&
      !Array.isArray(overrideVal)
    ) {
      (result as Record<string, unknown>)[key] = deepMerge(
        baseVal as Record<string, unknown>,
        overrideVal as Record<string, unknown>,
      );
    } else if (overrideVal !== undefined) {
      (result as Record<string, unknown>)[key] = overrideVal;
    }
  }
  return result;
}

export function applyPreset(
  preset: DeepPartial<DotfigConfig>,
  userConfig: DotfigConfig,
): DotfigConfig {
  return deepMerge(
    deepMerge({} as DotfigConfig, preset as Record<string, unknown>),
    userConfig as unknown as Record<string, unknown>,
  ) as DotfigConfig;
}

export const presetNames = Object.keys(presets);
