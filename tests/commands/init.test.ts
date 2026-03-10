import { describe, it, expect } from "vitest";
import { presetNames } from "../../src/presets/index.js";

describe("init 관련 검증", () => {
  it("프리셋 목록이 올바르다", () => {
    expect(presetNames).toContain("typescript");
    expect(presetNames).toContain("react");
    expect(presetNames).toContain("node");
    expect(presetNames.length).toBe(3);
  });
});
