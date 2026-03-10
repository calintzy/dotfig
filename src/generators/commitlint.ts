import type { DotfigConfig } from "../schema/config.js";
import type { Generator } from "./index.js";

export const commitlintGenerator: Generator = {
  name: "Commitlint",
  fileName: "commitlint.config.js",

  generate(config: DotfigConfig): string {
    const commitlintConfig = config.commitlint;

    let extendsArr = ["@commitlint/config-conventional"];

    if (
      commitlintConfig !== undefined &&
      typeof commitlintConfig !== "boolean" &&
      commitlintConfig.extends
    ) {
      extendsArr = commitlintConfig.extends;
    }

    const lines = [
      "export default {",
      `  extends: [${extendsArr.map((e) => `"${e}"`).join(", ")}],`,
      "};",
      "",
    ];

    return lines.join("\n");
  },
};
