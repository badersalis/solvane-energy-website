import type { Locale } from "./config";
import en from "./dictionaries/en";
import fr from "./dictionaries/fr";

const dictionaries = { en, fr };

export const getDictionary = (locale: Locale) => dictionaries[locale];
export type { Dictionary } from "./dictionaries/en";
