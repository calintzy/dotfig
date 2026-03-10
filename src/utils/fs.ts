import { readFile, writeFile, access } from "node:fs/promises";
import { join, dirname } from "node:path";
import { mkdir } from "node:fs/promises";

export async function fileExists(filePath: string): Promise<boolean> {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

export async function readTextFile(filePath: string): Promise<string> {
  return readFile(filePath, "utf-8");
}

export async function writeTextFile(
  filePath: string,
  content: string,
): Promise<void> {
  await mkdir(dirname(filePath), { recursive: true });
  await writeFile(filePath, content, "utf-8");
}

export function resolveFromCwd(...paths: string[]): string {
  return join(process.cwd(), ...paths);
}
