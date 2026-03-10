import type { DotfigConfig } from "../schema/config.js";

type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export const typescriptPreset: DeepPartial<DotfigConfig> = {
  rules: {
    indent: 2,
    semicolons: true,
    quotes: "single",
    "line-width": 100,
  },
  typescript: {
    strict: true,
    target: "ES2024",
    module: "ESNext",
    moduleResolution: "bundler",
  },
  format: {
    "trailing-comma": "all",
    "bracket-spacing": true,
  },
};
