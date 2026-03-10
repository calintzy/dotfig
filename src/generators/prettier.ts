import type { DotfigConfig } from "../schema/config.js";
import type { Generator } from "./index.js";

export const prettierGenerator: Generator = {
  name: "Prettier",
  fileName: ".prettierrc",

  generate(config: DotfigConfig): string {
    const { rules, format } = config;

    const prettierConfig: Record<string, unknown> = {
      semi: rules.semicolons,
      singleQuote: rules.quotes === "single",
      tabWidth: rules.indent,
      printWidth: rules["line-width"],
      trailingComma: format["trailing-comma"],
      bracketSpacing: format["bracket-spacing"],
    };

    if (format["arrow-parens"]) {
      prettierConfig.arrowParens = format["arrow-parens"];
    }
    if (format["end-of-line"]) {
      prettierConfig.endOfLine = format["end-of-line"];
    }

    return JSON.stringify(prettierConfig, null, 2) + "\n";
  },
};
