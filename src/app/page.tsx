import { SERVICES } from "@/lib/data/services";
import { SAAS_PROJECTS } from "@/lib/data/saas";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { HeroSection } from "@/components/sections/hero-section";
import { ServiceCard } from "@/components/sections/service-card";
import { FeatureList } from "@/components/sections/feature-list";
import { SaasCard } from "@/components/sections/saas-card";
import { CTABanner } from "@/components/sections/cta-banner";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <Section className="bg-background-secondary">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              What We Do
            </h2>
            <p className="mt-4 text-foreground-muted">
              Custom software for whatever problem you bring us, cloud
              consulting, DevOps, and software projects on demand.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.id}
                id={service.id}
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
            ))}
          </div>
        </Container>
      </Section>

      <Section id="saas">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              SaaS
            </h2>
            <p className="mt-4 text-foreground-muted">
              Products of our own, offered as a service.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SAAS_PROJECTS.map((project) => (
              <SaasCard key={project.id} {...project} />
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-background-secondary">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Why Choose Us
            </h2>
            <p className="mt-4 text-foreground-muted">
              We don&apos;t just write code. We build lasting partnerships
              grounded in technical excellence.
            </p>
          </div>
          <div className="mt-12">
            <FeatureList />
          </div>
        </Container>
      </Section>

      <CTABanner />
    </>
  );
}
