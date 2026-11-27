import type { Locale } from "@/i18n/config";

/** A string in every supported locale. */
export type L = Record<Locale, string>;
export type LList = Record<Locale, string[]>;

export const tr = (value: L, lang: Locale) => value[lang];
