import { Command } from "commander";
import { syncCommand } from "./commands/sync.js";
import { initCommand } from "./commands/init.js";
import { validateCommand } from "./commands/validate.js";
import { ejectCommand } from "./commands/eject.js";

const program = new Command();

program
  .name("dotfig")
  .description(
    "One config to rule them all — generate ESLint, Prettier, TypeScript, EditorConfig from a single dotfig.yml",
  )
  .version("0.1.0");

program
  .command("init")
  .description("대화형으로 dotfig.yml 생성")
  .action(async () => {
    await initCommand(process.cwd());
  });

program
  .command("sync")
  .description("dotfig.yml을 읽어 설정 파일 자동 생성")
  .option("--dry-run", "파일을 생성하지 않고 변경사항만 미리보기")
  .action(async (opts) => {
    await syncCommand(process.cwd(), { dryRun: opts.dryRun });
  });

program
  .command("validate")
  .description("dotfig.yml 검증만 수행 (파일 생성 없음)")
  .action(async () => {
    await validateCommand(process.cwd());
  });

program
  .command("eject")
  .description("설정 파일 생성 후 dotfig.yml 제거 (독립 모드)")
  .action(async () => {
    await ejectCommand(process.cwd());
  });

program.parse();
