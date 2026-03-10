import { describe, it, expect } from "vitest";
import { prettierGenerator } from "../../src/generators/prettier.js";
import { DotfigConfigSchema } from "../../src/schema/config.js";

describe("prettierGenerator", () => {
  it("기본 설정으로 .prettierrc를 생성한다", () => {
    const config = DotfigConfigSchema.parse({ version: 1 });
    const output = prettierGenerator.generate(config);
    const parsed = JSON.parse(output);

    expect(parsed.semi).toBe(true);
    expect(parsed.singleQuote).toBe(true);
    expect(parsed.tabWidth).toBe(2);
    expect(parsed.printWidth).toBe(100);
    expect(parsed.trailingComma).toBe("all");
    expect(parsed.bracketSpacing).toBe(true);
  });

  it("rules 섹션의 값이 매핑된다", () => {
    const config = DotfigConfigSchema.parse({
      version: 1,
      rules: {
        indent: 4,
        semicolons: false,
        quotes: "double",
        "line-width": 80,
      },
    });
    const output = prettierGenerator.generate(config);
    const parsed = JSON.parse(output);

    expect(parsed.semi).toBe(false);
    expect(parsed.singleQuote).toBe(false);
    expect(parsed.tabWidth).toBe(4);
    expect(parsed.printWidth).toBe(80);
  });

  it("format 섹션의 추가 옵션이 반영된다", () => {
    const config = DotfigConfigSchema.parse({
      version: 1,
      format: {
        "trailing-comma": "es5",
        "arrow-parens": "avoid",
        "end-of-line": "lf",
      },
    });
    const output = prettierGenerator.generate(config);
    const parsed = JSON.parse(output);

    expect(parsed.trailingComma).toBe("es5");
    expect(parsed.arrowParens).toBe("avoid");
    expect(parsed.endOfLine).toBe("lf");
  });

  it("파일명이 .prettierrc이다", () => {
    expect(prettierGenerator.fileName).toBe(".prettierrc");
  });
});
