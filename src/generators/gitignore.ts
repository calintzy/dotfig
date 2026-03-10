import type { DotfigConfig } from "../schema/config.js";
import type { Generator } from "./index.js";

const BASE_PATTERNS = [
  "node_modules/",
  "dist/",
  "build/",
  "coverage/",
  "*.tsbuildinfo",
  ".DS_Store",
  "Thumbs.db",
  "*.log",
  "npm-debug.log*",
];

const PRESET_PATTERNS: Record<string, string[]> = {
  typescript: [],
  react: [".next/", "out/"],
  node: [".env", ".env.*"],
};

export const gitignoreGenerator: Generator = {
  name: "gitignore",
  fileName: ".gitignore",

  generate(config: DotfigConfig): string {
    const patterns = [
      ...BASE_PATTERNS,
      ...(PRESET_PATTERNS[config.preset] ?? []),
      ...config.gitignore.extra,
    ];

    const unique = [...new Set(patterns)];
    return unique.join("\n") + "\n";
  },
};
