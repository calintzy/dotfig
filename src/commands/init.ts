import { join } from "node:path";
import { select, confirm, input } from "@inquirer/prompts";
import { writeTextFile, fileExists } from "../utils/fs.js";
import { logger } from "../utils/logger.js";
import { stringify } from "yaml";
import { presetNames } from "../presets/index.js";

export async function initCommand(cwd: string): Promise<void> {
  const configPath = join(cwd, "dotfig.yml");

  if (await fileExists(configPath)) {
    const overwrite = await confirm({
      message: "dotfig.yml이 이미 존재합니다. 덮어쓰시겠습니까?",
      default: false,
    });
    if (!overwrite) {
      logger.info("취소되었습니다.");
      return;
    }
  }

  const preset = await select({
    message: "프리셋을 선택하세요:",
    choices: presetNames.map((name) => ({
      name,
      value: name,
      description: getPresetDescription(name),
    })),
  });

  const indentStr = await input({
    message: "들여쓰기 크기 (기본: 2):",
    default: "2",
    validate: (v) => {
      const n = Number(v);
      return n >= 1 && n <= 8 ? true : "1~8 사이의 숫자를 입력하세요.";
    },
  });

  const semicolons = await confirm({
    message: "세미콜론 사용?",
    default: true,
  });

  const quotes = await select({
    message: "따옴표 스타일:",
    choices: [
      { name: "single (')", value: "single" },
      { name: 'double (")', value: "double" },
    ],
  });

  const lineWidthStr = await input({
    message: "줄 너비 (기본: 100):",
    default: "100",
    validate: (v) => {
      const n = Number(v);
      return n >= 40 && n <= 320 ? true : "40~320 사이의 숫자를 입력하세요.";
    },
  });

  const config = {
    version: 1 as const,
    preset,
    rules: {
      indent: Number(indentStr),
      semicolons,
      quotes,
      "line-width": Number(lineWidthStr),
    },
  };

  const yamlContent = stringify(config, {
    lineWidth: 0,
    singleQuote: true,
  });

  await writeTextFile(configPath, yamlContent);
  logger.success("dotfig.yml이 생성되었습니다.");
  logger.info("`dotfig sync`로 설정 파일을 생성하세요.");
}

function getPresetDescription(name: string): string {
  switch (name) {
    case "typescript":
      return "TypeScript + ESLint + Prettier 기본 설정";
    case "react":
      return "React + TypeScript + JSX 지원";
    case "node":
      return "Node.js + TypeScript 서버 개발";
    default:
      return "";
  }
}
