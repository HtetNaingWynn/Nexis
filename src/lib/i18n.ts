import en from "@/locales/en";
import th from "@/locales/th";

export type Locale = "en" | "th";

// Use a loosened version of the en shape so Thai strings are accepted
export type Dictionary = {
  [K in keyof typeof en]: {
    [P in keyof (typeof en)[K]]: string;
  };
};

export const LOCALES: Locale[] = ["en", "th"];
export const DEFAULT_LOCALE: Locale = "th";
export const LOCALE_COOKIE = "nexis-locale";

const dictionaries: Record<Locale, Dictionary> = {
  en: en as unknown as Dictionary,
  th: th as unknown as Dictionary,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
}

/**
 * Replace template variables like {stock}, {query} in a translation string.
 */
export function t(str: string, vars?: Record<string, string | number>): string {
  if (!vars) return str;
  return str.replace(/\{(\w+)\}/g, (_, key) =>
    vars[key] !== undefined ? String(vars[key]) : `{${key}}`
  );
}
