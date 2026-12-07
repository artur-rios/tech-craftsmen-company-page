import type { Metadata } from "next";
import { COMPANY } from "@/lib/data/company";
import { DEFAULT_LOCALE, LANGUAGE_TAGS, LOCALES, localizedHref, type Locale } from "@/i18n/config";

/** Open Graph writes a locale with an underscore. */
const OPEN_GRAPH_LOCALES: Record<Locale, string> = { en: "en", "pt-br": "pt_BR" };

/**
 * A page's title and description, its address in its locale (relative to the root layout's metadataBase), the same
 * page in each language for search engines (hreflang), and its Open Graph card.
 */
export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  const languages: Record<string, string> = Object.fromEntries(
    LOCALES.map((l) => [LANGUAGE_TAGS[l], localizedHref(l, path)]),
  );
  languages["x-default"] = localizedHref(DEFAULT_LOCALE, path);

  const url = localizedHref(locale, path);

  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      siteName: COMPANY.name,
      locale: OPEN_GRAPH_LOCALES[locale],
      url,
      title,
      description,
    },
  };
}
