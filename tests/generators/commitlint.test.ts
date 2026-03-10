import { describe, it, expect } from "vitest";
import { commitlintGenerator } from "../../src/generators/commitlint.js";
import { DotfigConfigSchema } from "../../src/schema/config.js";

describe("commitlintGenerator", () => {
  it("기본 conventional config를 생성한다", () => {
    const config = DotfigConfigSchema.parse({
      version: 1,
      commitlint: true,
    });
    const output = commitlintGenerator.generate(config);

    expect(output).toContain("export default");
    expect(output).toContain("@commitlint/config-conventional");
  });

  it("커스텀 extends를 반영한다", () => {
    const config = DotfigConfigSchema.parse({
      version: 1,
      commitlint: {
        extends: ["@commitlint/config-angular"],
      },
    });
    const output = commitlintGenerator.generate(config);

    expect(output).toContain("@commitlint/config-angular");
    expect(output).not.toContain("config-conventional");
  });

  it("파일명이 commitlint.config.js이다", () => {
    expect(commitlintGenerator.fileName).toBe("commitlint.config.js");
  });
});
