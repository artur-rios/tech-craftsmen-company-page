import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY } from "@/lib/data/company";
import { LANGUAGE_TAGS, LOCALES, localizedHref } from "@/i18n/config";
import { DICTIONARIES } from "@/i18n/dictionaries";
import { Logo } from "@/components/brand/logo";
import { ThemeScript } from "@/components/theme/theme-script";
import { inter, sourceSerif } from "./fonts";
import "./globals.css";

/**
 * The 404 page of any address that is not a page. The root layout is under app/[lang], so no not-found.tsx can
 * wrap an unmatched address (see Next's global-not-found), and this page does not know the visitor's language: it
 * says it in both, each with its home page.
 */
export const metadata: Metadata = {
  title: `${DICTIONARIES.en.notFound.title} | ${COMPANY.name}`,
};

export default function GlobalNotFound() {
  return (
    <html
      lang={LANGUAGE_TAGS.en}
      className={`${sourceSerif.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-screen flex-col items-center justify-center px-6 py-16 antialiased">
        <Link href="/" aria-label={COMPANY.name}>
          <Logo />
        </Link>
        <h1 className="mt-16 font-heading text-6xl font-bold">404</h1>
        <div className="mt-10 grid w-full max-w-3xl gap-px border border-border bg-border sm:grid-cols-2">
          {LOCALES.map((locale) => {
            const text = DICTIONARIES[locale].notFound;

            return (
              <div key={locale} lang={LANGUAGE_TAGS[locale]} className="bg-background p-8">
                <h2 className="font-heading text-2xl font-bold">{text.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{text.text}</p>
                <Link
                  href={localizedHref(locale, "/")}
                  className="mt-6 inline-block text-sm font-medium underline underline-offset-4"
                >
                  {text.back}
                </Link>
              </div>
            );
          })}
        </div>
      </body>
    </html>
  );
}
