import { join } from "node:path";
import { getActiveGenerators } from "../generators/index.js";
import { getPreset, applyPreset } from "../presets/index.js";
import { validateConfig } from "../schema/validate.js";
import { readTextFile, writeTextFile, fileExists } from "../utils/fs.js";
import { logger } from "../utils/logger.js";

export async function ejectCommand(cwd: string): Promise<void> {
  const configPath = join(cwd, "dotfig.yml");

  if (!(await fileExists(configPath))) {
    logger.error(
      "dotfig.yml을 찾을 수 없습니다. eject할 설정이 없습니다.",
    );
    process.exitCode = 1;
    return;
  }

  const yamlContent = await readTextFile(configPath);
  const result = validateConfig(yamlContent);

  if (!result.success) {
    logger.error("dotfig.yml 검증 실패:");
    for (const err of result.errors) {
      logger.error(`  ${err}`);
    }
    process.exitCode = 1;
    return;
  }

  let config = result.config;

  const preset = getPreset(config.preset);
  if (preset) {
    config = applyPreset(preset, config);
  }

  const activeGenerators = getActiveGenerators(config);
  let generated = 0;

  for (const generator of activeGenerators) {
    const content = generator.generate(config);
    const filePath = join(cwd, generator.fileName);
    await writeTextFile(filePath, content);
    logger.file("생성", generator.fileName);
    generated++;
  }

  // dotfig.yml을 .dotfig.yml.bak으로 이름 변경
  const backupPath = join(cwd, "dotfig.yml.bak");
  const originalContent = await readTextFile(configPath);
  await writeTextFile(backupPath, originalContent);

  const { unlink } = await import("node:fs/promises");
  await unlink(configPath);

  console.log("");
  logger.success(`${generated}개 설정 파일 생성 완료.`);
  logger.success("dotfig.yml → dotfig.yml.bak 으로 백업됨.");
  logger.info("이제 생성된 파일을 직접 수정할 수 있습니다.");
  logger.info("dotfig를 다시 사용하려면 dotfig.yml.bak을 dotfig.yml로 복원하세요.");
}
