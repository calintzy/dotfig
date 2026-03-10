import { describe, it, expect } from "vitest";
import { typescriptGenerator } from "../../src/generators/typescript.js";
import { DotfigConfigSchema } from "../../src/schema/config.js";

describe("typescriptGenerator", () => {
  it("기본 설정으로 tsconfig.json을 생성한다", () => {
    const config = DotfigConfigSchema.parse({ version: 1 });
    const output = typescriptGenerator.generate(config);
    const parsed = JSON.parse(output);

    expect(parsed.compilerOptions.target).toBe("ES2024");
    expect(parsed.compilerOptions.strict).toBe(true);
    expect(parsed.compilerOptions.module).toBe("ESNext");
    expect(parsed.compilerOptions.moduleResolution).toBe("bundler");
    expect(parsed.compilerOptions.esModuleInterop).toBe(true);
    expect(parsed.include).toContain("src/**/*");
  });

  it("jsx 옵션이 설정되면 포함된다", () => {
    const config = DotfigConfigSchema.parse({
      version: 1,
      typescript: { jsx: "react-jsx" },
    });
    const output = typescriptGenerator.generate(config);
    const parsed = JSON.parse(output);

    expect(parsed.compilerOptions.jsx).toBe("react-jsx");
  });

  it("paths 옵션이 설정되면 baseUrl과 함께 포함된다", () => {
    const config = DotfigConfigSchema.parse({
      version: 1,
      typescript: {
        paths: { "@/*": ["./src/*"] },
      },
    });
    const output = typescriptGenerator.generate(config);
    const parsed = JSON.parse(output);

    expect(parsed.compilerOptions.baseUrl).toBe(".");
    expect(parsed.compilerOptions.paths["@/*"]).toEqual(["./src/*"]);
  });

  it("파일명이 tsconfig.json이다", () => {
    expect(typescriptGenerator.fileName).toBe("tsconfig.json");
  });
});
