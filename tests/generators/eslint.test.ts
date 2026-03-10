import { describe, it, expect } from "vitest";
import { eslintGenerator } from "../../src/generators/eslint.js";
import { DotfigConfigSchema } from "../../src/schema/config.js";

describe("eslintGenerator", () => {
  it("기본 TypeScript 설정으로 eslint.config.js를 생성한다", () => {
    const config = DotfigConfigSchema.parse({ version: 1 });
    const output = eslintGenerator.generate(config);

    expect(output).toContain('import js from "@eslint/js"');
    expect(output).toContain('import tseslint from "typescript-eslint"');
    expect(output).toContain("js.configs.recommended");
    expect(output).toContain("tseslint.configs.recommended");
    expect(output).toContain('"quotes"');
    expect(output).toContain('"max-len"');
  });

  it("semicolons: false일 때 semi 규칙이 추가된다", () => {
    const config = DotfigConfigSchema.parse({
      version: 1,
      rules: { semicolons: false },
    });
    const output = eslintGenerator.generate(config);

    expect(output).toContain('"semi"');
    expect(output).toContain('"never"');
  });

  it("lint 섹션의 추가 규칙이 반영된다", () => {
    const config = DotfigConfigSchema.parse({
      version: 1,
      lint: {
        "no-unused-vars": "error",
        "no-console": "warn",
      },
    });
    const output = eslintGenerator.generate(config);

    expect(output).toContain('"no-unused-vars"');
    expect(output).toContain('"error"');
    expect(output).toContain('"no-console"');
    expect(output).toContain('"warn"');
  });

  it("react 프리셋일 때 React 플러그인이 포함된다", () => {
    const config = DotfigConfigSchema.parse({
      version: 1,
      preset: "react",
    });
    const output = eslintGenerator.generate(config);

    expect(output).toContain('import react from "eslint-plugin-react"');
    expect(output).toContain("react-hooks");
  });

  it("ignores 설정이 포함된다", () => {
    const config = DotfigConfigSchema.parse({ version: 1 });
    const output = eslintGenerator.generate(config);

    expect(output).toContain("ignores");
    expect(output).toContain('"dist/"');
    expect(output).toContain('"node_modules/"');
  });

  it("파일명이 eslint.config.js이다", () => {
    expect(eslintGenerator.fileName).toBe("eslint.config.js");
  });
});
