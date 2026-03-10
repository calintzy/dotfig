import { join } from "node:path";
import { validateConfig } from "../schema/validate.js";
import { readTextFile, fileExists } from "../utils/fs.js";
import { logger } from "../utils/logger.js";

export async function validateCommand(cwd: string): Promise<void> {
  const configPath = join(cwd, "dotfig.yml");

  if (!(await fileExists(configPath))) {
    logger.error(
      "dotfig.yml을 찾을 수 없습니다. `dotfig init`으로 먼저 생성하세요.",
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

  const { config } = result;

  logger.success("dotfig.yml 검증 통과");
  console.log("");
  logger.info(`프리셋: ${config.preset}`);
  logger.info(
    `규칙: indent=${config.rules.indent}, quotes=${config.rules.quotes}, semi=${config.rules.semicolons}, width=${config.rules["line-width"]}`,
  );
  logger.info(`TypeScript: strict=${config.typescript.strict}, target=${config.typescript.target}`);

  if (Object.keys(config.lint).length > 0) {
    logger.info(`ESLint 추가 규칙: ${Object.keys(config.lint).join(", ")}`);
  }
  if (config.gitignore.extra.length > 0) {
    logger.info(`gitignore 추가: ${config.gitignore.extra.join(", ")}`);
  }
}
