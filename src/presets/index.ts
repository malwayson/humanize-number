import { HumanizeOptions } from "../types/index.js";

// Re-export individual presets for tree-shaking
export { approximate } from "./approximate.js";
export { compact } from "./compact.js";
export { detailed } from "./detailed.js";
export { financial } from "./financial.js";
export { imperial } from "./imperial.js";
export { metric } from "./metric.js";
export { minimal } from "./minimal.js";
export { scientific } from "./scientific.js";
export { verbose } from "./verbose.js";

// Import for presets object
import approximatePreset from "./approximate.js";
import compactPreset from "./compact.js";
import detailedPreset from "./detailed.js";
import financialPreset from "./financial.js";
import imperialPreset from "./imperial.js";
import metricPreset from "./metric.js";
import minimalPreset from "./minimal.js";
import scientificPreset from "./scientific.js";
import verbosePreset from "./verbose.js";

/**
 * Collection of all presets
 */
export const presets = {
  compact: compactPreset,
  verbose: verbosePreset,
  financial: financialPreset,
  scientific: scientificPreset,
  approximate: approximatePreset,
  metric: metricPreset,
  imperial: imperialPreset,
  minimal: minimalPreset,
  detailed: detailedPreset,
};

/**
 * Get preset by name
 */
export function getPreset(name: keyof typeof presets): HumanizeOptions {
  return presets[name];
}
