import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { validateCommand } from "../../src/commands/validate.js";

describe("validateCommand", () => {
  let tempDir: string;

  beforeEach(async () => {
    tempDir = await mkdtemp(join(tmpdir(), "dotfig-test-"));
  });

  afterEach(async () => {
    await rm(tempDir, { recursive: true, force: true });
  });

  it("dotfig.yml이 없으면 에러를 출력한다", async () => {
    await validateCommand(tempDir);
    expect(process.exitCode).toBe(1);
    process.exitCode = undefined;
  });

  it("유효한 dotfig.yml이면 성공을 출력한다", async () => {
    const yaml = `version: 1\npreset: typescript\n`;
    await writeFile(join(tempDir, "dotfig.yml"), yaml);

    await validateCommand(tempDir);
    expect(process.exitCode).toBeUndefined();
  });

  it("잘못된 dotfig.yml이면 에러를 출력한다", async () => {
    const yaml = `version: 99\npreset: invalid\n`;
    await writeFile(join(tempDir, "dotfig.yml"), yaml);

    await validateCommand(tempDir);
    expect(process.exitCode).toBe(1);
    process.exitCode = undefined;
  });

  it("전체 설정이 있는 dotfig.yml을 검증한다", async () => {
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
  jsx: react-jsx
lint:
  no-console: warn
gitignore:
  extra:
    - ".env"
`;
    await writeFile(join(tempDir, "dotfig.yml"), yaml);

    await validateCommand(tempDir);
    expect(process.exitCode).toBeUndefined();
  });
});
