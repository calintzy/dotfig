import type { DotfigConfig } from "../schema/config.js";
import type { Generator } from "./index.js";

export const typescriptGenerator: Generator = {
  name: "TypeScript",
  fileName: "tsconfig.json",

  generate(config: DotfigConfig): string {
    const { typescript: ts } = config;

    const compilerOptions: Record<string, unknown> = {
      target: ts.target,
      module: ts.module ?? "ESNext",
      moduleResolution: ts.moduleResolution ?? "bundler",
      strict: ts.strict,
      esModuleInterop: true,
      skipLibCheck: true,
      forceConsistentCasingInFileNames: true,
      resolveJsonModule: true,
      isolatedModules: true,
      declaration: true,
      declarationMap: true,
      sourceMap: true,
      outDir: "./dist",
    };

    if (ts.jsx) {
      compilerOptions.jsx = ts.jsx;
    }
    if (ts.paths) {
      compilerOptions.baseUrl = ts.baseUrl ?? ".";
      compilerOptions.paths = ts.paths;
    }
    if (ts.lib) {
      compilerOptions.lib = ts.lib;
    }

    const tsconfig: Record<string, unknown> = {
      compilerOptions,
      include: ["src/**/*"],
      exclude: ["node_modules", "dist"],
    };

    return JSON.stringify(tsconfig, null, 2) + "\n";
  },
};
