import { SERVICES } from "@/lib/data/services";
import { SAAS_PROJECTS } from "@/lib/data/saas";
import { localizedHref } from "@/i18n/config";
import { format } from "@/i18n/dictionaries";
import { getDictionary, getLocale } from "@/i18n/server";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { HeroSection } from "@/components/sections/hero-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServiceCard } from "@/components/sections/service-card";
import { FeatureList } from "@/components/sections/feature-list";
import { SaasCard } from "@/components/sections/saas-card";
import { CTABanner } from "@/components/sections/cta-banner";

export default async function HomePage() {
  const locale = await getLocale();
  const dict = await getDictionary();

  return (
    <>
      <HeroSection locale={locale} text={dict.hero} />

      <Section className="bg-background-secondary">
        <Container>
          <SectionHeading
            title={dict.home.whatWeDoTitle}
            description={dict.home.whatWeDoDescription}
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.id}
                href={localizedHref(locale, `/services#${service.id}`)}
                title={dict.services.items[service.id].title}
                description={dict.services.items[service.id].description}
                icon={service.icon}
              />
            ))}
          </div>
        </Container>
      </Section>

      <Section id="saas">
        <Container>
          <SectionHeading title={dict.home.saasTitle} description={dict.home.saasDescription} />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {SAAS_PROJECTS.map((project) => {
              const { name, description } = dict.saas.projects[project.id];

              return (
                <SaasCard
                  key={project.id}
                  name={name}
                  description={description}
                  href={project.href}
                  comingSoon={project.comingSoon}
                  comingSoonLabel={dict.saas.comingSoon}
                  visitLabel={format(dict.saas.visit, { name })}
                />
              );
            })}
          </div>
        </Container>
      </Section>

      <Section className="bg-background-secondary">
        <Container>
          <SectionHeading title={dict.home.whyTitle} description={dict.home.whyDescription} />
          <div className="mt-14">
            <FeatureList features={dict.home.features} />
          </div>
        </Container>
      </Section>

      <CTABanner locale={locale} text={dict.cta} />
    </>
  );
}
