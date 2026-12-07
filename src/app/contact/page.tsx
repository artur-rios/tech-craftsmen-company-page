import type { Metadata } from "next";
import { connection } from "next/server";
import { Mail } from "lucide-react";
import { COMPANY } from "@/lib/data/company";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata: Metadata = {
  title: `Contact | ${COMPANY.name}`,
  description: `Get in touch with ${COMPANY.name}. Let's discuss your project.`,
};

export default async function ContactPage() {
  // The Turnstile site key and the address are set per environment when the container runs, and the image is built
  // once: read them for each request, not when the page is built.
  await connection();

  const siteKey = process.env.TURNSTILE_SITE_KEY || undefined;
  const ownerEmail = process.env.CONTACT_OWNER_EMAIL || undefined;

  return (
    <>
      <Section>
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h1
              className="text-4xl font-bold tracking-tight sm:text-5xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Get in Touch
            </h1>
            <p className="mt-4 text-lg text-foreground-muted">
              Have a project in mind? Let&apos;s talk about how we can help.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="bg-background-secondary">
        <Container>
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <h2
                className="text-2xl font-bold"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Contact Info
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
                Tell us about your project with the form, and we&apos;ll reply
                to the address you give.
              </p>
              {ownerEmail && (
                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="h-5 w-5 text-accent" />
                    <a
                      href={`mailto:${ownerEmail}`}
                      className="transition-colors hover:text-accent"
                    >
                      {ownerEmail}
                    </a>
                  </div>
                </div>
              )}
            </div>
            <div className="lg:col-span-3">
              <ContactForm siteKey={siteKey} ownerEmail={ownerEmail} />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
