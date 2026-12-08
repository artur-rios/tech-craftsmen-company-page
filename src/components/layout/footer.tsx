import Link from "next/link";
import { COMPANY } from "@/lib/data/company";
import { NAV_ITEMS } from "@/lib/data/navigation";
import { localizedHref } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/brand/logo";
import { Separator } from "@/components/ui/separator";

export async function Footer() {
  const locale = await getLocale();
  const dict = await getDictionary();

  return (
    <footer className="border-t border-border bg-background-secondary">
      <Container>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Link
              href={localizedHref(locale, "/")}
              aria-label={COMPANY.name}
              className="text-foreground"
            >
              <Logo />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-foreground-muted">
              {dict.hero.tagline}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold tracking-[0.2em] uppercase">
              {dict.footer.quickLinks}
            </h3>
            <nav className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={localizedHref(locale, item.href)}
                  className="text-sm text-foreground-muted transition-colors hover:text-foreground"
                >
                  {dict.nav[item.key]}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold tracking-[0.2em] uppercase">
              {dict.footer.contact}
            </h3>
            <div className="flex flex-col gap-2 text-sm text-foreground-muted">
              <p>{dict.footer.contactText}</p>
              <Link
                href={localizedHref(locale, "/contact")}
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                {dict.footer.contactLink}
              </Link>
            </div>
          </div>
        </div>

        <Separator />

        <div className="py-6 text-center text-sm text-foreground-muted">
          &copy; {new Date().getFullYear()} {COMPANY.name}.{" "}
          <a
            href="https://github.com/artur-rios/tech-craftsmen-company-page/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            {dict.footer.license}
          </a>
          .
        </div>
      </Container>
    </footer>
  );
}
