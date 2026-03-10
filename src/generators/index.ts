import type { DotfigConfig } from "../schema/config.js";
import { editorconfigGenerator } from "./editorconfig.js";
import { gitignoreGenerator } from "./gitignore.js";
import { prettierGenerator } from "./prettier.js";
import { prettierignoreGenerator } from "./prettierignore.js";
import { typescriptGenerator } from "./typescript.js";
import { eslintGenerator } from "./eslint.js";
import { lintStagedGenerator } from "./lintstaged.js";
import { commitlintGenerator } from "./commitlint.js";

export interface Generator {
  name: string;
  fileName: string;
  generate(config: DotfigConfig): string;
}

export const coreGenerators: Generator[] = [
  editorconfigGenerator,
  gitignoreGenerator,
  prettierGenerator,
  prettierignoreGenerator,
  typescriptGenerator,
  eslintGenerator,
];

export const optionalGenerators: Record<string, Generator> = {
  "lint-staged": lintStagedGenerator,
  commitlint: commitlintGenerator,
};

export function getActiveGenerators(config: DotfigConfig): Generator[] {
  const active = [...coreGenerators];

  if (config["lint-staged"]) {
    active.push(lintStagedGenerator);
  }
  if (config.commitlint) {
    active.push(commitlintGenerator);
  }

  return active;
}

// 하위 호환: 기존 테스트에서 사용
export const generators = coreGenerators;

export function getGenerator(name: string): Generator | undefined {
  const all = [...coreGenerators, ...Object.values(optionalGenerators)];
  return all.find(
    (g) => g.name.toLowerCase() === name.toLowerCase(),
  );
}
