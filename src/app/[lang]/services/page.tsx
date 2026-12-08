import type { Metadata } from "next";
import { SERVICES } from "@/lib/data/services";
import { COMPANY } from "@/lib/data/company";
import { getDictionary, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/i18n/metadata";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServiceDetail } from "@/components/sections/service-detail";
import { CTABanner } from "@/components/sections/cta-banner";
import { Separator } from "@/components/ui/separator";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();

  return pageMetadata(
    await getLocale(),
    "/services",
    `${dict.meta.servicesTitle} | ${COMPANY.name}`,
    dict.meta.servicesDescription,
  );
}

export default async function ServicesPage() {
  const locale = await getLocale();
  const dict = await getDictionary();

  return (
    <>
      <Section>
        <Container>
          <SectionHeading as="h1" title={dict.services.title} description={dict.services.description} />
        </Container>
      </Section>

      <Section className="bg-background-secondary">
        <Container>
          <div className="space-y-12">
            {SERVICES.map((service, index) => (
              <div key={service.id}>
                {index > 0 && <Separator className="mb-12" />}
                <ServiceDetail
                  id={service.id}
                  icon={service.icon}
                  technologies={service.technologies}
                  whatWeOfferLabel={dict.services.whatWeOffer}
                  {...dict.services.items[service.id]}
                />
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CTABanner locale={locale} text={dict.cta} />
    </>
  );
}
