export { DotfigConfigSchema } from "./schema/config.js";
export type { DotfigConfig } from "./schema/config.js";
export { validateConfig } from "./schema/validate.js";
export { generators, coreGenerators, getActiveGenerators } from "./generators/index.js";
export type { Generator } from "./generators/index.js";
export { getPreset, applyPreset, presetNames } from "./presets/index.js";
export { loadPlugins } from "./plugins/loader.js";
