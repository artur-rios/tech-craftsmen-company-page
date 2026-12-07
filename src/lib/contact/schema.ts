import * as z from "zod";
import { format } from "@/i18n/dictionaries";
import { en, type Dictionary } from "@/i18n/dictionaries/en";

/** Hermes's own limits (its FR-EM-06 and FR-EM-07): what reaches it must fit. */
export const HERMES_MAX_SUBJECT_LENGTH = 200;
export const HERMES_MAX_BODY_LENGTH = 10_000;

/** What the route reads at most, before it parses anything. */
export const MAX_BODY_BYTES = 64 * 1024;

/**
 * The form's limits. The name goes into the subject and, with the company, under the message in the body, so these
 * leave room for both within Hermes's limits (route.test.ts checks every field at its limit).
 */
export const MIN_NAME_LENGTH = 2;
export const MAX_NAME_LENGTH = 100;
export const MAX_COMPANY_LENGTH = 100;
export const MIN_MESSAGE_LENGTH = 10;
export const MAX_MESSAGE_LENGTH = 9_000;

/** One line: a line break in the name could add a header to the message. */
const oneLine = /^[^\r\n]*$/;

/** The validation messages, with {min} and {max} placeholders: the form passes its language's (form.errors). */
export type ContactFieldMessages = Dictionary["form"]["errors"];

/**
 * The fields the form fills in, shared by the form and the route so both refuse the same things. Only the messages
 * differ: the form shows them in the visitor's language, and the route answers with a status, not a message.
 */
export function createContactFieldsSchema(messages: ContactFieldMessages) {
  const tooLong = (max: number) => format(messages.tooLong, { max });

  return z.object({
    name: z
      .string()
      .trim()
      .min(MIN_NAME_LENGTH, format(messages.nameTooShort, { min: MIN_NAME_LENGTH }))
      .max(MAX_NAME_LENGTH, tooLong(MAX_NAME_LENGTH))
      .regex(oneLine, messages.oneLine),
    email: z.email(messages.email),
    company: z
      .string()
      .trim()
      .max(MAX_COMPANY_LENGTH, tooLong(MAX_COMPANY_LENGTH))
      .regex(oneLine, messages.oneLine)
      .optional(),
    message: z
      .string()
      .trim()
      .min(MIN_MESSAGE_LENGTH, format(messages.messageTooShort, { min: MIN_MESSAGE_LENGTH }))
      .max(MAX_MESSAGE_LENGTH, tooLong(MAX_MESSAGE_LENGTH)),
  });
}

/** The route's schema, with the English messages. */
export const contactFieldsSchema = createContactFieldsSchema(en.form.errors);

export type ContactFields = z.infer<typeof contactFieldsSchema>;

/** What the route accepts: the fields and the visitor's Turnstile token. */
export const contactRequestSchema = contactFieldsSchema.extend({
  turnstileToken: z.string().min(1),
});

export type ContactRequest = z.infer<typeof contactRequestSchema>;

/** What the route answers. The form decides what to show for each. */
export type ContactStatus =
  | "sent"
  | "invalid"
  | "too-large"
  | "rejected"
  | "unavailable";
