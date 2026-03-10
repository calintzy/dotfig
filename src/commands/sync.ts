import { join } from "node:path";
import { getActiveGenerators, type Generator } from "../generators/index.js";
import { getPreset, applyPreset } from "../presets/index.js";
import { validateConfig } from "../schema/validate.js";
import { readTextFile, writeTextFile, fileExists } from "../utils/fs.js";
import { logger } from "../utils/logger.js";
import { computeDiff, formatDiffSummary, type DiffResult } from "../utils/diff.js";
import { loadPlugins } from "../plugins/loader.js";

export interface SyncOptions {
  dryRun?: boolean;
}

export async function syncCommand(
  cwd: string,
  options: SyncOptions = {},
): Promise<void> {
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

  let config = result.config;

  const preset = getPreset(config.preset);
  if (preset) {
    config = applyPreset(preset, config);
  }

  // 활성 generator 목록 (core + optional)
  const activeGenerators: Generator[] = getActiveGenerators(config);

  // 플러그인 로드
  if (config.plugins.length > 0) {
    const pluginGenerators = await loadPlugins(config.plugins, cwd);
    activeGenerators.push(...pluginGenerators);
  }

  if (options.dryRun) {
    logger.info("dry-run 모드: 파일을 생성하지 않습니다.\n");
  }

  const results: DiffResult[] = [];

  for (const generator of activeGenerators) {
    const newContent = generator.generate(config);
    const filePath = join(cwd, generator.fileName);

    let oldContent: string | null = null;
    if (await fileExists(filePath)) {
      oldContent = await readTextFile(filePath);
    }

    const diff = computeDiff(oldContent, newContent, generator.fileName);
    results.push(diff);

    if (diff.status === "created") {
      logger.file("생성", generator.fileName);
    } else if (diff.status === "updated") {
      logger.file("변경", generator.fileName);
      if (diff.changes) {
        console.log(diff.changes);
        console.log("");
      }
    } else {
      logger.file("동일", generator.fileName);
    }

    if (!options.dryRun) {
      await writeTextFile(filePath, newContent);
    }
  }

  console.log("");
  const summary = formatDiffSummary(results);
  if (options.dryRun) {
    logger.info(`미리보기: ${summary}`);
  } else {
    logger.success(`완료: ${summary}`);
  }
}
