import type { DotfigConfig } from "../schema/config.js";
import type { Generator } from "./index.js";

export const editorconfigGenerator: Generator = {
  name: "EditorConfig",
  fileName: ".editorconfig",

  generate(config: DotfigConfig): string {
    const { rules } = config;
    const lines = [
      "root = true",
      "",
      "[*]",
      `indent_style = space`,
      `indent_size = ${rules.indent}`,
      `end_of_line = lf`,
      `charset = utf-8`,
      `trim_trailing_whitespace = true`,
      `insert_final_newline = true`,
      `max_line_length = ${rules["line-width"]}`,
      "",
      "[*.md]",
      "trim_trailing_whitespace = false",
      "",
    ];

    return lines.join("\n");
  },
};
