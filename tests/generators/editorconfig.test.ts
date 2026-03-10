import { describe, it, expect } from "vitest";
import { editorconfigGenerator } from "../../src/generators/editorconfig.js";
import { DotfigConfigSchema } from "../../src/schema/config.js";

describe("editorconfigGenerator", () => {
  it("기본 설정으로 .editorconfig를 생성한다", () => {
    const config = DotfigConfigSchema.parse({ version: 1 });
    const output = editorconfigGenerator.generate(config);

    expect(output).toContain("root = true");
    expect(output).toContain("indent_style = space");
    expect(output).toContain("indent_size = 2");
    expect(output).toContain("end_of_line = lf");
    expect(output).toContain("charset = utf-8");
    expect(output).toContain("max_line_length = 100");
    expect(output).toContain("[*.md]");
    expect(output).toContain("trim_trailing_whitespace = false");
  });

  it("커스텀 indent와 line-width를 반영한다", () => {
    const config = DotfigConfigSchema.parse({
      version: 1,
      rules: { indent: 4, "line-width": 120 },
    });
    const output = editorconfigGenerator.generate(config);

    expect(output).toContain("indent_size = 4");
    expect(output).toContain("max_line_length = 120");
  });

  it("파일명이 .editorconfig이다", () => {
    expect(editorconfigGenerator.fileName).toBe(".editorconfig");
  });
});
