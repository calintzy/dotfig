import type { DotfigConfig } from "../schema/config.js";
import type { Generator } from "./index.js";

export const lintStagedGenerator: Generator = {
  name: "LintStaged",
  fileName: ".lintstagedrc.json",

  generate(config: DotfigConfig): string {
    const lintStagedConfig = config["lint-staged"];

    if (lintStagedConfig !== undefined && typeof lintStagedConfig !== "boolean") {
      return JSON.stringify(lintStagedConfig, null, 2) + "\n";
    }

    const isReact = config.preset === "react";
    const tsGlob = isReact ? "*.{ts,tsx}" : "*.ts";

    const result: Record<string, string[]> = {
      [tsGlob]: ["eslint --fix", "prettier --write"],
      "*.{json,md,yml,yaml}": ["prettier --write"],
    };

    return JSON.stringify(result, null, 2) + "\n";
  },
};
