import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { DICTIONARIES, type Dictionary } from "@/i18n/dictionaries";

/** The locale of the page being rendered: the root parameter of app/[lang]. Server Components only. */
export async function getLocale(): Promise<Locale> {
  const locale = await lang();

  if (!isLocale(locale)) {
    notFound();
  }

  return locale;
}

/** The text of the page being rendered, in its locale. */
export async function getDictionary(): Promise<Dictionary> {
  return DICTIONARIES[await getLocale()];
}
