import { notFound } from "next/navigation";
import { getDict, isLocale, type Locale } from "./i18n";

export type PageProps = { params: Promise<{ lang: string }> };

export async function load(params: PageProps["params"]) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { lang: lang as Locale, t: getDict(lang) };
}
