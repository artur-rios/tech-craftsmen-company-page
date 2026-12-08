import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COMPANY } from "@/lib/data/company";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { Container } from "@/components/layout/container";
import { Mark } from "@/components/brand/mark";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  locale: Locale;
  text: Dictionary["hero"];
}

export function HeroSection({ locale, text }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      {/* A fine grid, as on a drafting table: the craft the name speaks of. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] opacity-60"
      />
      <Container className="relative">
        <div className="grid min-h-[78vh] items-center gap-12 py-20 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.32em] text-foreground-muted uppercase">
              {COMPANY.name}
            </p>
            <h1 className="mt-6 font-heading text-4xl leading-[1.1] font-bold tracking-[-0.01em] sm:text-5xl lg:text-6xl">
              {text.tagline}
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-foreground-muted sm:text-lg">
              {text.body}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button render={<Link href={localizedHref(locale, "/contact")} />} size="lg">
                {text.primary}
                <ArrowRight className="ml-1 size-4" />
              </Button>
              <Button
                render={<Link href={localizedHref(locale, "/services")} />}
                variant="outline"
                size="lg"
              >
                {text.secondary}
              </Button>
            </div>
          </div>

          <div aria-hidden="true" className="hidden justify-center lg:flex">
            <div className="flex aspect-square w-full max-w-sm items-center justify-center border border-foreground bg-background">
              <Mark className="w-3/5" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
