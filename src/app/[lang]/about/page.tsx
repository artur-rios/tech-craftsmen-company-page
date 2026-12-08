import type { Metadata } from "next";
import { COMPANY } from "@/lib/data/company";
import { PEOPLE } from "@/lib/data/people";
import { format } from "@/i18n/dictionaries";
import { getDictionary, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/i18n/metadata";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { PersonCard } from "@/components/sections/person-card";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();

  return pageMetadata(
    await getLocale(),
    "/about",
    `${dict.meta.aboutTitle} | ${COMPANY.name}`,
    format(dict.meta.aboutDescription, { company: COMPANY.name }),
  );
}

export default async function AboutPage() {
  const dict = await getDictionary();

  return (
    <>
      <Section>
        <Container>
          <SectionHeading
            as="h1"
            title={format(dict.about.title, { company: COMPANY.name })}
            description={dict.about.subtitle}
          />
        </Container>
      </Section>

      <Section className="bg-background-secondary">
        <Container>
          <div className="mx-auto max-w-4xl">
            <SectionHeading align="left" title={dict.about.missionTitle} />
            <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-3">
              {dict.about.mission.map((item) => (
                <div key={item.title} className="bg-background p-6">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section id="people">
        <Container>
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              align="left"
              title={dict.about.peopleTitle}
              description={format(dict.about.peopleIntro, { company: COMPANY.name })}
            />
            <div className="mt-10 space-y-12">
              {PEOPLE.map((person) => (
                <PersonCard
                  key={person.id}
                  {...person}
                  {...dict.about.people[person.id]}
                  photoAlt={format(dict.about.photoAlt, { name: person.name })}
                />
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
