import en, { type Dict } from "./dict/en";
import th from "./dict/th";

export const locales = ["en", "th"] as const;
export type Locale = (typeof locales)[number];

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const getDict = (lang: Locale): Dict => (lang === "th" ? th : en);

// English lives at the root (/fight), Thai under /th (/th/fight).
export const href = (lang: Locale, path: string) => {
  const p = path === "/" ? "" : path;
  return lang === "th" ? `/th${p}` || "/th" : p || "/";
};
