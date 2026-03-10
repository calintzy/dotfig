import { describe, it, expect } from "vitest";
import { lintStagedGenerator } from "../../src/generators/lintstaged.js";
import { DotfigConfigSchema } from "../../src/schema/config.js";

describe("lintStagedGenerator", () => {
  it("typescript 프리셋에서 *.ts 글로브를 생성한다", () => {
    const config = DotfigConfigSchema.parse({
      version: 1,
      "lint-staged": true,
    });
    const output = lintStagedGenerator.generate(config);
    const parsed = JSON.parse(output);

    expect(parsed["*.ts"]).toContain("eslint --fix");
    expect(parsed["*.ts"]).toContain("prettier --write");
    expect(parsed["*.{json,md,yml,yaml}"]).toContain("prettier --write");
  });

  it("react 프리셋에서 *.{ts,tsx} 글로브를 생성한다", () => {
    const config = DotfigConfigSchema.parse({
      version: 1,
      preset: "react",
      "lint-staged": true,
    });
    const output = lintStagedGenerator.generate(config);
    const parsed = JSON.parse(output);

    expect(parsed["*.{ts,tsx}"]).toContain("eslint --fix");
  });

  it("커스텀 설정을 그대로 출력한다", () => {
    const config = DotfigConfigSchema.parse({
      version: 1,
      "lint-staged": {
        "*.{ts,tsx}": ["eslint --fix"],
      },
    });
    const output = lintStagedGenerator.generate(config);
    const parsed = JSON.parse(output);

    expect(parsed["*.{ts,tsx}"]).toEqual(["eslint --fix"]);
  });

  it("파일명이 .lintstagedrc.json이다", () => {
    expect(lintStagedGenerator.fileName).toBe(".lintstagedrc.json");
  });
});
