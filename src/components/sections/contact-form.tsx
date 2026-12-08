"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { TurnstileWidget } from "@/components/sections/turnstile-widget";
import {
  type ContactStatus,
  contactFieldsSchema,
} from "@/lib/contact/schema";

/** The fields, and the honeypot a person never sees: a bot that fills it in is answered as if it were sent. */
const formSchema = contactFieldsSchema.extend({ website: z.string() });

type FormValues = z.infer<typeof formSchema>;

interface ContactFormProps {
  /** Absent until the environment is configured, when the form gives way to the address. */
  siteKey?: string;
  /** Where to write when the form cannot send. */
  ownerEmail?: string;
}

type Outcome = ContactStatus | "idle";

function Fallback({
  ownerEmail,
  failed,
}: {
  ownerEmail?: string;
  failed: boolean;
}) {
  if (!ownerEmail) {
    return (
      <p className="text-sm text-foreground-muted" role="status">
        {failed
          ? "The message could not be sent. Please try again later."
          : "The contact form is not available right now. Please try again later."}
      </p>
    );
  }

  return (
    <p className="text-sm text-foreground-muted" role="status">
      {failed
        ? "The message could not be sent from here. Please write to "
        : "Write to us at "}
      <a className="text-accent underline" href={`mailto:${ownerEmail}`}>
        {ownerEmail}
      </a>
      .
    </p>
  );
}

export function ContactForm({ siteKey, ownerEmail }: ContactFormProps) {
  const [outcome, setOutcome] = useState<Outcome>("idle");
  const [token, setToken] = useState("");
  const [widgetFailed, setWidgetFailed] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
      website: "",
    },
  });

  function receiveToken(received: string) {
    setToken(received);

    if (received) {
      setWidgetFailed(false);
    }
  }

  async function onSubmit(values: FormValues) {
    setOutcome("idle");

    let status: ContactStatus = "unavailable";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, turnstileToken: token }),
      });

      status = ((await response.json()) as { status: ContactStatus }).status;
    } catch {
      status = "unavailable";
    }

    setOutcome(status);
    setToken("");
    setResetKey((key) => key + 1);

    if (status === "sent") {
      reset();
    }
  }

  if (!siteKey) {
    return <Fallback ownerEmail={ownerEmail} failed={false} />;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input
            id="name"
            autoComplete="name"
            placeholder="Your name"
            {...register("name")}
          />
          <FieldError errors={[errors.name]} />
        </Field>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            {...register("email")}
          />
          <FieldError errors={[errors.email]} />
        </Field>
      </div>

      <Field>
        <FieldLabel htmlFor="company">Company (optional)</FieldLabel>
        <Input
          id="company"
          autoComplete="organization"
          placeholder="Your company"
          {...register("company")}
        />
        <FieldError errors={[errors.company]} />
      </Field>

      <Field>
        <FieldLabel htmlFor="message">Message</FieldLabel>
        <Textarea
          id="message"
          placeholder="Tell us about your project..."
          className="min-h-[140px]"
          {...register("message")}
        />
        <FieldDescription>
          Your message is sent to us by email, and our reply goes to the
          address you give.
        </FieldDescription>
        <FieldError errors={[errors.message]} />
      </Field>

      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label>
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </label>
      </div>

      <TurnstileWidget
        siteKey={siteKey}
        onToken={receiveToken}
        onFailure={() => setWidgetFailed(true)}
        resetKey={resetKey}
      />

      <Button
        type="submit"
        size="lg"
        className="w-full sm:w-auto"
        disabled={!token || isSubmitting}
      >
        <Send className="mr-2 h-4 w-4" />
        {isSubmitting ? "Sending..." : "Send Message"}
      </Button>

      {outcome === "sent" && (
        <p className="text-sm text-accent" role="status">
          Your message has been sent. Thank you, we&apos;ll get back to you
          soon.
        </p>
      )}
      {(outcome === "invalid" || outcome === "too-large") && (
        <p className="text-sm text-destructive" role="alert">
          Please check the fields and try again.
        </p>
      )}
      {outcome === "rejected" && (
        <p className="text-sm text-destructive" role="alert">
          The verification failed. Please try again.
        </p>
      )}
      {(outcome === "unavailable" || widgetFailed) && (
        <Fallback ownerEmail={ownerEmail} failed />
      )}
    </form>
  );
}
