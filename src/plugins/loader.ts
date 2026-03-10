import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import type { Generator } from "../generators/index.js";
import { logger } from "../utils/logger.js";

export async function loadPlugins(
  pluginPaths: string[],
  cwd: string,
): Promise<Generator[]> {
  const loaded: Generator[] = [];

  for (const pluginPath of pluginPaths) {
    try {
      const absolutePath = resolve(cwd, pluginPath);
      const fileUrl = pathToFileURL(absolutePath).href;
      const mod = (await import(fileUrl)) as {
        default?: Generator;
        generator?: Generator;
      };

      const generator = mod.default ?? mod.generator;

      if (!generator || !generator.name || !generator.fileName || !generator.generate) {
        logger.warn(
          `플러그인 "${pluginPath}": Generator 인터페이스를 구현하지 않았습니다.`,
        );
        continue;
      }

      loaded.push(generator);
      logger.info(`플러그인 로드: ${generator.name} (${pluginPath})`);
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      logger.warn(`플러그인 "${pluginPath}" 로드 실패: ${message}`);
    }
  }

  return loaded;
}
