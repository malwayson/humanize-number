import { LocaleCode, LocaleConfig } from "../types/index.js";

// Re-export individual locales for tree-shaking
export { deDE } from "./de-DE.js";
export { enGB } from "./en-GB.js";
export { enUS } from "./en-US.js";
export { esES } from "./es-ES.js";
export { frFR } from "./fr-FR.js";
export { jaJP } from "./ja-JP.js";
export { ptBR } from "./pt-BR.js";
export { ruRU } from "./ru-RU.js";
export { zhCN } from "./zh-CN.js";

// Import for locales object
import deDELocale from "./de-DE.js";
import enGBLocale from "./en-GB.js";
import enUSLocale from "./en-US.js";
import esESLocale from "./es-ES.js";
import frFRLocale from "./fr-FR.js";
import jaJPLocale from "./ja-JP.js";
import ptBRLocale from "./pt-BR.js";
import ruRULocale from "./ru-RU.js";
import zhCNLocale from "./zh-CN.js";

/**
 * Locale registry
 */
export const locales: Record<LocaleCode, LocaleConfig> = {
  "en-US": enUSLocale,
  "en-GB": enGBLocale,
  "de-DE": deDELocale,
  "fr-FR": frFRLocale,
  "es-ES": esESLocale,
  "ja-JP": jaJPLocale,
  "zh-CN": zhCNLocale,
  "pt-BR": ptBRLocale,
  "ru-RU": ruRULocale,
};

/**
 * Get locale configuration
 */
export function getLocale(code: LocaleCode): LocaleConfig {
  return locales[code] || enUSLocale;
}

/**
 * Register a custom locale
 */
export function registerLocale(locale: LocaleConfig): void {
  locales[locale.code] = locale;
}
