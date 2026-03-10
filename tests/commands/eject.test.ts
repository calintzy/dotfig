import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { mkdtemp, rm, writeFile, readFile, access } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ejectCommand } from "../../src/commands/eject.js";

describe("ejectCommand", () => {
  let tempDir: string;

  beforeEach(async () => {
    tempDir = await mkdtemp(join(tmpdir(), "dotfig-eject-"));
  });

  afterEach(async () => {
    await rm(tempDir, { recursive: true, force: true });
  });

  it("dotfig.yml이 없으면 에러를 출력한다", async () => {
    await ejectCommand(tempDir);
    expect(process.exitCode).toBe(1);
    process.exitCode = undefined;
  });

  it("설정 파일을 생성하고 dotfig.yml을 백업한다", async () => {
    const yaml = `version: 1\npreset: typescript\n`;
    await writeFile(join(tempDir, "dotfig.yml"), yaml);

    await ejectCommand(tempDir);

    // 설정 파일이 생성됨
    const prettierrc = await readFile(join(tempDir, ".prettierrc"), "utf-8");
    expect(prettierrc.length).toBeGreaterThan(0);

    // dotfig.yml이 삭제됨
    const ymlExists = await access(join(tempDir, "dotfig.yml"))
      .then(() => true)
      .catch(() => false);
    expect(ymlExists).toBe(false);

    // dotfig.yml.bak이 생성됨
    const bakContent = await readFile(join(tempDir, "dotfig.yml.bak"), "utf-8");
    expect(bakContent).toBe(yaml);
  });
});
