"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "@/lib/data/navigation";
import { COMPANY } from "@/lib/data/company";
import {
  LANGUAGE_TAGS,
  LOCALES,
  localizedHref,
  pagePath,
  switchLocalePath,
  type Locale,
} from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  locale: Locale;
  labels: Dictionary["nav"];
}

export function Header({ locale, labels }: HeaderProps) {
  // The page without its locale: the same on the server (/en/services) and in the browser (/services).
  const pathname = usePathname();
  const currentPage = pagePath(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const otherLocale = LOCALES.find((l) => l !== locale)!;

  const navLinks = NAV_ITEMS.map((item) => {
    const active = currentPage === item.href;

    return (
      <Link
        key={item.href}
        href={localizedHref(locale, item.href)}
        onClick={() => setMobileOpen(false)}
        aria-current={active ? "page" : undefined}
        className={cn(
          "text-sm underline-offset-[6px] transition-colors hover:text-foreground",
          active
            ? "font-medium text-foreground underline decoration-1"
            : "text-foreground-muted",
        )}
      >
        {labels[item.key]}
      </Link>
    );
  });

  const languageLink = (
    <Link
      href={switchLocalePath(pathname, otherLocale)}
      hrefLang={LANGUAGE_TAGS[otherLocale]}
      lang={LANGUAGE_TAGS[otherLocale]}
      aria-label={labels.otherLanguageLabel}
      title={labels.otherLanguageLabel}
      className="inline-flex h-9 items-center gap-1.5 rounded-md px-1.5 text-xs sm:px-2 font-semibold tracking-[0.12em] text-foreground-muted transition-colors hover:bg-background-secondary hover:text-foreground"
    >
      <Languages className="hidden size-4 sm:block" aria-hidden="true" />
      {labels.otherLanguageShort}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
      <Container>
        <div className="flex h-18 items-center justify-between gap-3 sm:gap-6">
          <Link
            href={localizedHref(locale, "/")}
            aria-label={COMPANY.name}
            className="text-foreground"
          >
            <Logo />
          </Link>

          <nav className="hidden items-center gap-8 md:flex">{navLinks}</nav>

          <div className="hidden items-center gap-1 md:flex">
            {languageLink}
            <ThemeToggle label={labels.toggleTheme} />
            <Button
              render={<Link href={localizedHref(locale, "/contact")} />}
              className="ml-3"
            >
              {labels.getInTouch}
            </Button>
          </div>

          <div className="flex items-center md:hidden">
            {languageLink}
            <ThemeToggle label={labels.toggleTheme} />
            <button
              type="button"
              className="inline-flex size-9 items-center justify-center text-foreground"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={labels.toggleMenu}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-border py-4 md:hidden">
            <nav className="flex flex-col gap-4">
              {navLinks}
              <Button
                render={<Link href={localizedHref(locale, "/contact")} />}
                onClick={() => setMobileOpen(false)}
                className="mt-2 w-full"
              >
                {labels.getInTouch}
              </Button>
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
}
