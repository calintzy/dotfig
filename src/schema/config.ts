import { z } from "zod";

export const RulesSchema = z.object({
  indent: z.number().min(1).max(8).default(2),
  semicolons: z.boolean().default(true),
  quotes: z.enum(["single", "double"]).default("single"),
  "line-width": z.number().min(40).max(320).default(100),
});

export const TypeScriptSchema = z.object({
  strict: z.boolean().default(true),
  target: z.string().default("ES2024"),
  jsx: z.enum(["react-jsx", "react-jsxdev", "react", "preserve"]).optional(),
  paths: z.record(z.array(z.string())).optional(),
  lib: z.array(z.string()).optional(),
  module: z.string().optional(),
  moduleResolution: z.string().optional(),
  baseUrl: z.string().optional(),
});

export const LintSchema = z.record(z.union([z.string(), z.number()]));

export const FormatSchema = z.object({
  "trailing-comma": z
    .enum(["all", "es5", "none"])
    .default("all"),
  "bracket-spacing": z.boolean().default(true),
  "arrow-parens": z.enum(["always", "avoid"]).optional(),
  "end-of-line": z.enum(["lf", "crlf", "auto"]).optional(),
});

export const GitignoreSchema = z.object({
  extra: z.array(z.string()).default([]),
});

export const LintStagedSchema = z.union([
  z.boolean(),
  z.object({
    "*.{ts,tsx}": z.array(z.string()).optional(),
    "*.{js,jsx}": z.array(z.string()).optional(),
    "*.{json,md,yml,yaml}": z.array(z.string()).optional(),
  }),
]);

export const CommitlintSchema = z.union([
  z.boolean(),
  z.object({
    extends: z.array(z.string()).default(["@commitlint/config-conventional"]),
  }),
]);

export const PluginsSchema = z.array(z.string()).default([]);

export const DotfigConfigSchema = z.object({
  version: z.literal(1),
  preset: z.enum(["typescript", "react", "node"]).default("typescript"),
  rules: RulesSchema.default({}),
  typescript: TypeScriptSchema.default({}),
  lint: LintSchema.default({}),
  format: FormatSchema.default({}),
  gitignore: GitignoreSchema.default({}),
  "lint-staged": LintStagedSchema.optional(),
  commitlint: CommitlintSchema.optional(),
  plugins: PluginsSchema.default([]),
});

export type DotfigConfig = z.infer<typeof DotfigConfigSchema>;
export type Rules = z.infer<typeof RulesSchema>;
export type TypeScriptConfig = z.infer<typeof TypeScriptSchema>;
export type FormatConfig = z.infer<typeof FormatSchema>;
export type GitignoreConfig = z.infer<typeof GitignoreSchema>;
