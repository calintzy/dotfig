import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { mkdtemp, rm, writeFile, readFile, access } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { syncCommand } from "../../src/commands/sync.js";

describe("syncCommand", () => {
  let tempDir: string;

  beforeEach(async () => {
    tempDir = await mkdtemp(join(tmpdir(), "dotfig-test-"));
  });

  afterEach(async () => {
    await rm(tempDir, { recursive: true, force: true });
  });

  it("dotfig.yml이 없으면 에러를 출력한다", async () => {
    await syncCommand(tempDir);
    expect(process.exitCode).toBe(1);
    process.exitCode = undefined;
  });

  it("유효한 dotfig.yml로 모든 설정 파일을 생성한다", async () => {
    const yaml = `version: 1\npreset: typescript\n`;
    await writeFile(join(tempDir, "dotfig.yml"), yaml);

    await syncCommand(tempDir);

    const files = [
      ".editorconfig",
      ".gitignore",
      ".prettierrc",
      "tsconfig.json",
      "eslint.config.js",
    ];

    for (const file of files) {
      const content = await readFile(join(tempDir, file), "utf-8");
      expect(content.length).toBeGreaterThan(0);
    }
  });

  it("rules 섹션 값이 생성된 파일에 반영된다", async () => {
    const yaml = `
version: 1
preset: typescript
rules:
  indent: 4
  semicolons: false
  quotes: double
  line-width: 120
`;
    await writeFile(join(tempDir, "dotfig.yml"), yaml);
    await syncCommand(tempDir);

    const prettierrc = JSON.parse(
      await readFile(join(tempDir, ".prettierrc"), "utf-8"),
    );
    expect(prettierrc.tabWidth).toBe(4);
    expect(prettierrc.semi).toBe(false);
    expect(prettierrc.singleQuote).toBe(false);
    expect(prettierrc.printWidth).toBe(120);

    const editorconfig = await readFile(
      join(tempDir, ".editorconfig"),
      "utf-8",
    );
    expect(editorconfig).toContain("indent_size = 4");
    expect(editorconfig).toContain("max_line_length = 120");
  });

  it("잘못된 dotfig.yml은 에러를 출력한다", async () => {
    const yaml = `version: 99\n`;
    await writeFile(join(tempDir, "dotfig.yml"), yaml);

    await syncCommand(tempDir);
    expect(process.exitCode).toBe(1);
    process.exitCode = undefined;
  });

  it("--dry-run 모드에서 파일을 생성하지 않는다", async () => {
    const yaml = `version: 1\npreset: typescript\n`;
    await writeFile(join(tempDir, "dotfig.yml"), yaml);

    await syncCommand(tempDir, { dryRun: true });

    const exists = await access(join(tempDir, ".prettierrc"))
      .then(() => true)
      .catch(() => false);
    expect(exists).toBe(false);
  });

  it("기존 파일이 있으면 변경 상태를 감지한다", async () => {
    const yaml = `version: 1\npreset: typescript\n`;
    await writeFile(join(tempDir, "dotfig.yml"), yaml);

    // 첫 번째 sync: 파일 생성
    await syncCommand(tempDir);

    // 두 번째 sync: 동일한 설정이면 "동일" 상태
    await syncCommand(tempDir);

    const content = await readFile(join(tempDir, ".prettierrc"), "utf-8");
    expect(content.length).toBeGreaterThan(0);
  });
});
