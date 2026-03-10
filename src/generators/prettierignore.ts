import type { DotfigConfig } from "../schema/config.js";
import type { Generator } from "./index.js";

const BASE_PATTERNS = [
  "dist/",
  "build/",
  "coverage/",
  "node_modules/",
  "*.min.js",
  "*.min.css",
  "package-lock.json",
  "pnpm-lock.yaml",
  "yarn.lock",
];

export const prettierignoreGenerator: Generator = {
  name: "Prettierignore",
  fileName: ".prettierignore",

  generate(config: DotfigConfig): string {
    const patterns = [
      ...BASE_PATTERNS,
      ...config.gitignore.extra,
    ];

    const unique = [...new Set(patterns)];
    return unique.join("\n") + "\n";
  },
};
