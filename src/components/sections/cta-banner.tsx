import Link from "next/link";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { Container } from "@/components/layout/container";
import { Mark } from "@/components/brand/mark";

interface CTABannerProps {
  locale: Locale;
  text: Dictionary["cta"];
}

/** The page inverted: black on the light theme, white on the dark one. */
export function CTABanner({ locale, text }: CTABannerProps) {
  return (
    <section className="bg-foreground py-20 text-background">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <Mark className="h-10 w-auto" />
          <h2 className="mt-8 font-heading text-3xl font-bold tracking-[-0.01em] sm:text-4xl">
            {text.title}
          </h2>
          <p className="mt-4 text-lg opacity-75">{text.description}</p>
          <Link
            href={localizedHref(locale, "/contact")}
            className="mt-10 inline-flex h-11 items-center rounded-md bg-background px-6 text-sm font-medium text-foreground transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
          >
            {text.button}
          </Link>
        </div>
      </Container>
    </section>
  );
}
