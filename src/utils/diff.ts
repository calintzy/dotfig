import chalk from "chalk";

export interface DiffResult {
  fileName: string;
  status: "created" | "updated" | "unchanged";
  changes?: string;
}

export function computeDiff(
  oldContent: string | null,
  newContent: string,
  fileName: string,
): DiffResult {
  if (oldContent === null) {
    return { fileName, status: "created" };
  }

  if (oldContent === newContent) {
    return { fileName, status: "unchanged" };
  }

  const oldLines = oldContent.split("\n");
  const newLines = newContent.split("\n");
  const diffLines: string[] = [];

  diffLines.push(chalk.bold(`--- a/${fileName}`));
  diffLines.push(chalk.bold(`+++ b/${fileName}`));

  const maxLen = Math.max(oldLines.length, newLines.length);

  let inHunk = false;
  let hunkStart = -1;
  const hunkBuffer: string[] = [];

  for (let i = 0; i < maxLen; i++) {
    const oldLine = oldLines[i];
    const newLine = newLines[i];

    if (oldLine === newLine) {
      if (inHunk) {
        hunkBuffer.push(chalk.dim(` ${oldLine ?? ""}`));
        if (hunkBuffer.filter((l) => !l.startsWith("\x1b")).length > 2) {
          flushHunk();
        }
      }
      continue;
    }

    if (!inHunk) {
      inHunk = true;
      hunkStart = i + 1;
      hunkBuffer.length = 0;
    }

    if (oldLine !== undefined && newLine !== undefined) {
      hunkBuffer.push(chalk.red(`- ${oldLine}`));
      hunkBuffer.push(chalk.green(`+ ${newLine}`));
    } else if (oldLine !== undefined) {
      hunkBuffer.push(chalk.red(`- ${oldLine}`));
    } else if (newLine !== undefined) {
      hunkBuffer.push(chalk.green(`+ ${newLine}`));
    }
  }

  if (inHunk) {
    flushHunk();
  }

  function flushHunk() {
    diffLines.push(chalk.cyan(`@@ line ${hunkStart} @@`));
    diffLines.push(...hunkBuffer);
    inHunk = false;
    hunkBuffer.length = 0;
  }

  return {
    fileName,
    status: "updated",
    changes: diffLines.join("\n"),
  };
}

export function formatDiffSummary(results: DiffResult[]): string {
  const created = results.filter((r) => r.status === "created");
  const updated = results.filter((r) => r.status === "updated");
  const unchanged = results.filter((r) => r.status === "unchanged");

  const parts: string[] = [];
  if (created.length > 0)
    parts.push(chalk.green(`${created.length}개 생성`));
  if (updated.length > 0)
    parts.push(chalk.yellow(`${updated.length}개 변경`));
  if (unchanged.length > 0)
    parts.push(chalk.dim(`${unchanged.length}개 동일`));

  return parts.join(", ");
}
