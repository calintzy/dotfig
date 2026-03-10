import { describe, it, expect } from "vitest";
import { validateConfig } from "../../src/schema/validate.js";

describe("validateConfig", () => {
  it("유효한 최소 설정을 파싱한다", () => {
    const yaml = `version: 1\npreset: typescript\n`;
    const result = validateConfig(yaml);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.config.version).toBe(1);
      expect(result.config.preset).toBe("typescript");
    }
  });

  it("기본값이 올바르게 적용된다", () => {
    const yaml = `version: 1\n`;
    const result = validateConfig(yaml);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.config.rules.indent).toBe(2);
      expect(result.config.rules.semicolons).toBe(true);
      expect(result.config.rules.quotes).toBe("single");
      expect(result.config.rules["line-width"]).toBe(100);
    }
  });

  it("모든 섹션이 포함된 전체 설정을 파싱한다", () => {
    const yaml = `
version: 1
preset: react
rules:
  indent: 4
  semicolons: false
  quotes: double
  line-width: 120
typescript:
  strict: true
  target: ES2022
  jsx: react-jsx
lint:
  no-unused-vars: error
  no-console: warn
format:
  trailing-comma: es5
  bracket-spacing: false
gitignore:
  extra:
    - "*.local"
    - ".env"
`;
    const result = validateConfig(yaml);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.config.rules.indent).toBe(4);
      expect(result.config.rules.semicolons).toBe(false);
      expect(result.config.typescript.jsx).toBe("react-jsx");
      expect(result.config.lint["no-console"]).toBe("warn");
      expect(result.config.format["trailing-comma"]).toBe("es5");
      expect(result.config.gitignore.extra).toContain("*.local");
    }
  });

  it("잘못된 YAML은 에러를 반환한다", () => {
    const yaml = `version: 1\n  invalid: [`;
    const result = validateConfig(yaml);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors[0]).toContain("YAML 파싱 오류");
    }
  });

  it("잘못된 version은 에러를 반환한다", () => {
    const yaml = `version: 2\npreset: typescript\n`;
    const result = validateConfig(yaml);
    expect(result.success).toBe(false);
  });

  it("잘못된 preset은 에러를 반환한다", () => {
    const yaml = `version: 1\npreset: invalid\n`;
    const result = validateConfig(yaml);
    expect(result.success).toBe(false);
  });

  it("indent 범위를 초과하면 에러를 반환한다", () => {
    const yaml = `version: 1\nrules:\n  indent: 20\n`;
    const result = validateConfig(yaml);
    expect(result.success).toBe(false);
  });
});
