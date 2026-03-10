import { describe, it, expect } from "vitest";
import { prettierignoreGenerator } from "../../src/generators/prettierignore.js";
import { DotfigConfigSchema } from "../../src/schema/config.js";

describe("prettierignoreGenerator", () => {
  it("기본 패턴이 포함된다", () => {
    const config = DotfigConfigSchema.parse({ version: 1 });
    const output = prettierignoreGenerator.generate(config);

    expect(output).toContain("dist/");
    expect(output).toContain("node_modules/");
    expect(output).toContain("coverage/");
    expect(output).toContain("package-lock.json");
  });

  it("gitignore extra 패턴이 추가된다", () => {
    const config = DotfigConfigSchema.parse({
      version: 1,
      gitignore: { extra: [".env", "*.local"] },
    });
    const output = prettierignoreGenerator.generate(config);

    expect(output).toContain(".env");
    expect(output).toContain("*.local");
  });

  it("파일명이 .prettierignore이다", () => {
    expect(prettierignoreGenerator.fileName).toBe(".prettierignore");
  });
});
