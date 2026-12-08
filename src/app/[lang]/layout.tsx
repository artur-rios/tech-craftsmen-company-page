import type { Metadata, Viewport } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ThemeScript } from "@/components/theme/theme-script";
import { LANGUAGE_TAGS, LOCALES } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/i18n/metadata";
import { inter, sourceSerif } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

/** Any other first segment is not a language: src/proxy.ts has already served English addresses from /en. */
export const dynamicParams = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary();

  return {
    // The production address: links to each language and the Open Graph card are built from it.
    metadataBase: new URL("https://www.techcraftsmen.net"),
    ...pageMetadata(locale, "/", dict.meta.title, dict.meta.description),
    icons: {
      // favicon.ico (visual-identity/2-sizes) is app/favicon.ico, which Next links by itself.
      icon: { url: "/brand/icon.svg", type: "image/svg+xml" },
      apple: "/brand/apple-touch-icon.png",
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111111" },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  const dict = await getDictionary();

  return (
    // The theme script sets the "dark" class before React hydrates, so the class differs from the server's.
    <html
      lang={LANGUAGE_TAGS[locale]}
      className={`${sourceSerif.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <Header locale={locale} labels={dict.nav} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
