import chalk from "chalk";

export const logger = {
  success(msg: string) {
    console.log(chalk.green("✓"), msg);
  },
  warn(msg: string) {
    console.log(chalk.yellow("⚠"), msg);
  },
  error(msg: string) {
    console.error(chalk.red("✗"), msg);
  },
  info(msg: string) {
    console.log(chalk.blue("ℹ"), msg);
  },
  file(action: string, filePath: string) {
    console.log(chalk.green("✓"), chalk.dim(action), chalk.bold(filePath));
  },
};
