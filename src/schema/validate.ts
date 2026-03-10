import { parse } from "yaml";
import { DotfigConfigSchema, type DotfigConfig } from "./config.js";

export interface ValidationResult {
  success: true;
  config: DotfigConfig;
}

export interface ValidationError {
  success: false;
  errors: string[];
}

export function validateConfig(
  yamlContent: string,
): ValidationResult | ValidationError {
  let parsed: unknown;
  try {
    parsed = parse(yamlContent);
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return { success: false, errors: [`YAML 파싱 오류: ${message}`] };
  }

  const result = DotfigConfigSchema.safeParse(parsed);

  if (!result.success) {
    const errors = result.error.issues.map(
      (issue) => `${issue.path.join(".")}: ${issue.message}`,
    );
    return { success: false, errors };
  }

  return { success: true, config: result.data };
}
