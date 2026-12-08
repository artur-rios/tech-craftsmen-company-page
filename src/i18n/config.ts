/**
 * The site's languages. English is the default and has the plain addresses (/services); Brazilian Portuguese has
 * the same pages under /pt-br (/pt-br/services). The pages live under app/[lang], so src/proxy.ts serves an English
 * address from /en/... without changing it, and sends a /en/... address to its plain one.
 */
export const LOCALES = ["en", "pt-br"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/** The language tag of each locale, for <html lang> and hreflang. */
export const LANGUAGE_TAGS: Record<Locale, string> = {
  en: "en",
  "pt-br": "pt-BR",
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** The locale an address starts with, if any, and the rest of the address. */
function splitLocale(pathname: string): { locale?: Locale; rest: string } {
  const [, first = "", ...others] = pathname.split("/");

  if (isLocale(first)) {
    const rest = others.join("/");
    return { locale: first, rest: rest ? `/${rest}` : "/" };
  }

  return { rest: pathname };
}

export type LocaleRoute =
  | { kind: "next" }
  | { kind: "rewrite"; pathname: string }
  | { kind: "redirect"; pathname: string };

/** What src/proxy.ts does with a page's address. */
export function routeLocale(pathname: string): LocaleRoute {
  const { locale, rest } = splitLocale(pathname);

  if (locale === undefined) {
    return {
      kind: "rewrite",
      pathname: `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`,
    };
  }

  if (locale === DEFAULT_LOCALE) {
    return { kind: "redirect", pathname: rest };
  }

  return { kind: "next" };
}

/** A link to one of the site's pages ("/", "/services#devops") in the given locale. */
export function localizedHref(locale: Locale, href: string): string {
  if (locale === DEFAULT_LOCALE) {
    return href;
  }

  if (href === "/") {
    return `/${locale}`;
  }

  return `/${locale}${href}`;
}

/**
 * The page an address shows, without its locale: "/services" for /services, /en/services and /pt-br/services. The
 * server renders an English page as /en/... and the browser shows it without /en, so a Client Component that reads
 * usePathname() compares this, which is the same on both, and hydrates without a mismatch.
 */
export function pagePath(pathname: string): string {
  return splitLocale(pathname).rest;
}

/** The address of the page being read, in another locale. */
export function switchLocalePath(pathname: string, target: Locale): string {
  return localizedHref(target, splitLocale(pathname).rest);
}
