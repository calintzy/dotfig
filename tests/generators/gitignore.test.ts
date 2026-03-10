import { describe, it, expect } from "vitest";
import { gitignoreGenerator } from "../../src/generators/gitignore.js";
import { DotfigConfigSchema } from "../../src/schema/config.js";

describe("gitignoreGenerator", () => {
  it("기본 패턴이 포함된다", () => {
    const config = DotfigConfigSchema.parse({ version: 1 });
    const output = gitignoreGenerator.generate(config);

    expect(output).toContain("node_modules/");
    expect(output).toContain("dist/");
    expect(output).toContain("coverage/");
    expect(output).toContain(".DS_Store");
  });

  it("react 프리셋일 때 .next/와 out/이 포함된다", () => {
    const config = DotfigConfigSchema.parse({
      version: 1,
      preset: "react",
    });
    const output = gitignoreGenerator.generate(config);

    expect(output).toContain(".next/");
    expect(output).toContain("out/");
  });

  it("node 프리셋일 때 .env가 포함된다", () => {
    const config = DotfigConfigSchema.parse({
      version: 1,
      preset: "node",
    });
    const output = gitignoreGenerator.generate(config);

    expect(output).toContain(".env");
  });

  it("extra 패턴이 추가된다", () => {
    const config = DotfigConfigSchema.parse({
      version: 1,
      gitignore: { extra: ["*.local", ".env.test"] },
    });
    const output = gitignoreGenerator.generate(config);

    expect(output).toContain("*.local");
    expect(output).toContain(".env.test");
  });

  it("중복 패턴이 제거된다", () => {
    const config = DotfigConfigSchema.parse({
      version: 1,
      preset: "node",
      gitignore: { extra: [".env"] },
    });
    const output = gitignoreGenerator.generate(config);

    const envCount = output.split("\n").filter((l) => l === ".env").length;
    expect(envCount).toBe(1);
  });

  it("파일명이 .gitignore이다", () => {
    expect(gitignoreGenerator.fileName).toBe(".gitignore");
  });
});
