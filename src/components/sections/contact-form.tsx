"use client";

import { useMemo, useState } from "react";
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
  createContactFieldsSchema,
} from "@/lib/contact/schema";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type FormText = Dictionary["form"];

/** The fields, and the honeypot a person never sees: a bot that fills it in is answered as if it were sent. */
function createFormSchema(messages: FormText["errors"]) {
  return createContactFieldsSchema(messages).extend({ website: z.string() });
}

type FormValues = z.infer<ReturnType<typeof createFormSchema>>;

interface ContactFormProps {
  locale: Locale;
  text: FormText;
  /** Absent until the environment is configured, when the form gives way to the address. */
  siteKey?: string;
  /** Where to write when the form cannot send. */
  ownerEmail?: string;
}

type Outcome = ContactStatus | "idle";

function Fallback({
  text,
  ownerEmail,
  failed,
}: {
  text: FormText;
  ownerEmail?: string;
  failed: boolean;
}) {
  if (!ownerEmail) {
    return (
      <p className="text-sm text-foreground-muted" role="status">
        {failed ? text.failed : text.unavailable}
      </p>
    );
  }

  return (
    <p className="text-sm text-foreground-muted" role="status">
      {failed ? text.failedWriteTo : text.writeTo}
      <a className="font-medium text-foreground underline" href={`mailto:${ownerEmail}`}>
        {ownerEmail}
      </a>
      .
    </p>
  );
}

export function ContactForm({ locale, text, siteKey, ownerEmail }: ContactFormProps) {
  const formSchema = useMemo(() => createFormSchema(text.errors), [text.errors]);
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
    return <Fallback text={text} ownerEmail={ownerEmail} failed={false} />;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field>
          <FieldLabel htmlFor="name">{text.name}</FieldLabel>
          <Input
            id="name"
            autoComplete="name"
            placeholder={text.namePlaceholder}
            {...register("name")}
          />
          <FieldError errors={[errors.name]} />
        </Field>
        <Field>
          <FieldLabel htmlFor="email">{text.email}</FieldLabel>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder={text.emailPlaceholder}
            {...register("email")}
          />
          <FieldError errors={[errors.email]} />
        </Field>
      </div>

      <Field>
        <FieldLabel htmlFor="company">{text.company}</FieldLabel>
        <Input
          id="company"
          autoComplete="organization"
          placeholder={text.companyPlaceholder}
          {...register("company")}
        />
        <FieldError errors={[errors.company]} />
      </Field>

      <Field>
        <FieldLabel htmlFor="message">{text.message}</FieldLabel>
        <Textarea
          id="message"
          placeholder={text.messagePlaceholder}
          className="min-h-[140px]"
          {...register("message")}
        />
        <FieldDescription>
          {text.messageDescription}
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
        language={locale}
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
        {isSubmitting ? text.sending : text.send}
      </Button>

      {outcome === "sent" && (
        <p className="text-sm font-medium" role="status">
          {text.sent}
        </p>
      )}
      {(outcome === "invalid" || outcome === "too-large") && (
        <p className="text-sm text-destructive" role="alert">
          {text.invalid}
        </p>
      )}
      {outcome === "rejected" && (
        <p className="text-sm text-destructive" role="alert">
          {text.rejected}
        </p>
      )}
      {(outcome === "unavailable" || widgetFailed) && (
        <Fallback text={text} ownerEmail={ownerEmail} failed />
      )}
    </form>
  );
}
