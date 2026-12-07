import type { Metadata } from "next";
import { COMPANY } from "@/lib/data/company";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { PersonCard } from "@/components/sections/person-card";
import { PEOPLE } from "@/lib/data/people";

export const metadata: Metadata = {
  title: `About | ${COMPANY.name}`,
  description: `Learn about ${COMPANY.name}: our mission and the people behind it.`,
};

export default function AboutPage() {
  return (
    <>
      <Section>
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h1
              className="text-4xl font-bold tracking-tight sm:text-5xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              About {COMPANY.name}
            </h1>
            <p className="mt-4 text-lg text-foreground-muted">
              We believe great software is built with care, not just code.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="bg-background-secondary">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2
              className="text-2xl font-bold"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Our Mission
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              <div>
                <h3 className="font-semibold text-accent">Quality First</h3>
                <p className="mt-2 text-sm text-foreground-muted">
                  We never compromise on testing, code review, or architecture.
                  Technical debt is debt we refuse to accumulate.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-accent">Client Success</h3>
                <p className="mt-2 text-sm text-foreground-muted">
                  Your goals are our goals. We measure success by the value we
                  deliver, not the hours we bill.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-accent">Continuous Growth</h3>
                <p className="mt-2 text-sm text-foreground-muted">
                  Technology evolves fast. We invest in learning, open source,
                  and staying at the forefront of our craft.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="people">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2
              className="text-2xl font-bold"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              People
            </h2>
            <p className="mt-4 leading-relaxed text-foreground-muted">
              {COMPANY.name} is an initiative by Artur Rios.
            </p>
            <div className="mt-8 space-y-12">
              {PEOPLE.map((person) => (
                <PersonCard key={person.id} {...person} />
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
