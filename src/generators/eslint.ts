import type { DotfigConfig } from "../schema/config.js";
import type { Generator } from "./index.js";

function formatValue(value: unknown): string {
  if (typeof value === "string") return `"${value}"`;
  return String(value);
}

export const eslintGenerator: Generator = {
  name: "ESLint",
  fileName: "eslint.config.js",

  generate(config: DotfigConfig): string {
    const { rules, lint, preset } = config;
    const isReact = preset === "react";

    const lines: string[] = [];

    lines.push(`import js from "@eslint/js";`);
    lines.push(`import tseslint from "typescript-eslint";`);

    if (isReact) {
      lines.push(`import react from "eslint-plugin-react";`);
      lines.push(`import reactHooks from "eslint-plugin-react-hooks";`);
    }

    lines.push("");
    lines.push("export default tseslint.config(");
    lines.push("  js.configs.recommended,");
    lines.push("  ...tseslint.configs.recommended,");

    if (isReact) {
      lines.push("  react.configs.flat.recommended,");
      lines.push("  react.configs.flat[\"jsx-runtime\"],");
      lines.push("  {");
      lines.push("    plugins: {");
      lines.push(`      "react-hooks": reactHooks,`);
      lines.push("    },");
      lines.push("    rules: {");
      lines.push(`      ...reactHooks.configs.recommended.rules,`);
      lines.push("    },");
      lines.push("  },");
    }

    const ruleEntries: [string, string][] = [];

    if (!rules.semicolons) {
      ruleEntries.push(["semi", `["error", "never"]`]);
    }
    if (rules.quotes === "single") {
      ruleEntries.push(["quotes", `["error", "single"]`]);
    } else {
      ruleEntries.push(["quotes", `["error", "double"]`]);
    }
    ruleEntries.push([
      "max-len",
      `["warn", { code: ${rules["line-width"]} }]`,
    ]);

    for (const [key, value] of Object.entries(lint)) {
      ruleEntries.push([key, formatValue(value)]);
    }

    if (ruleEntries.length > 0) {
      lines.push("  {");
      lines.push("    rules: {");
      for (const [key, value] of ruleEntries) {
        lines.push(`      "${key}": ${value},`);
      }
      lines.push("    },");
      lines.push("  },");
    }

    lines.push("  {");
    lines.push("    ignores: [");
    lines.push(`      "dist/",`);
    lines.push(`      "node_modules/",`);
    lines.push(`      "coverage/",`);
    lines.push("    ],");
    lines.push("  },");
    lines.push(");");
    lines.push("");

    return lines.join("\n");
  },
};
