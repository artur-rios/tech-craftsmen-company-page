import type { Metadata } from "next";
import { connection } from "next/server";
import { Mail } from "lucide-react";
import { COMPANY } from "@/lib/data/company";
import { format } from "@/i18n/dictionaries";
import { getDictionary, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/i18n/metadata";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { ContactForm } from "@/components/sections/contact-form";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();

  return pageMetadata(
    await getLocale(),
    "/contact",
    `${dict.meta.contactTitle} | ${COMPANY.name}`,
    format(dict.meta.contactDescription, { company: COMPANY.name }),
  );
}

export default async function ContactPage() {
  // The Turnstile site key and the address are set per environment when the container runs, and the image is built
  // once: read them for each request, not when the page is built.
  await connection();

  const locale = await getLocale();
  const dict = await getDictionary();
  const siteKey = process.env.TURNSTILE_SITE_KEY || undefined;
  const ownerEmail = process.env.CONTACT_OWNER_EMAIL || undefined;

  return (
    <>
      <Section>
        <Container>
          <SectionHeading as="h1" title={dict.contact.title} description={dict.contact.subtitle} />
        </Container>
      </Section>

      <Section className="bg-background-secondary">
        <Container>
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <h2 className="font-heading text-2xl font-bold">{dict.contact.infoTitle}</h2>
              <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
                {dict.contact.infoText}
              </p>
              {ownerEmail && (
                <div className="mt-8 flex items-center gap-3 text-sm">
                  <Mail className="size-5" />
                  <a
                    href={`mailto:${ownerEmail}`}
                    className="font-medium underline-offset-4 hover:underline"
                  >
                    {ownerEmail}
                  </a>
                </div>
              )}
            </div>
            <div className="border border-border bg-background p-6 sm:p-8 lg:col-span-3">
              <ContactForm
                locale={locale}
                text={dict.form}
                siteKey={siteKey}
                ownerEmail={ownerEmail}
              />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
