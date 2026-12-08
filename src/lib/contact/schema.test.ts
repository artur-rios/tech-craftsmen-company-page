import { describe, expect, it } from "vitest";
import { DICTIONARIES } from "@/i18n/dictionaries";
import { contactFieldsSchema, createContactFieldsSchema } from "./schema";

const valid = { name: "Ana Souza", email: "ana@example.com", message: "Hello, I have a project." };

function messages(result: { success: boolean; error?: { issues: { path: PropertyKey[]; message: string }[] } }) {
  return Object.fromEntries((result.error?.issues ?? []).map((issue) => [issue.path.join("."), issue.message]));
}

describe("createContactFieldsSchema", () => {
  const portuguese = createContactFieldsSchema(DICTIONARIES["pt-br"].form.errors);

  it("given Portuguese messages, when the fields are too short or wrong, then the errors are in Portuguese with the limits", () => {
    const result = portuguese.safeParse({ name: "A", email: "not-an-email", message: "short" });

    expect(messages(result)).toEqual({
      name: "O nome deve ter pelo menos 2 caracteres",
      email: "Informe um endereço de e-mail válido",
      message: "A mensagem deve ter pelo menos 10 caracteres",
    });
  });

  it("given Portuguese messages, when a field is too long or spans lines, then the errors are in Portuguese", () => {
    const result = portuguese.safeParse({ ...valid, name: "Ana\nSouza", company: "x".repeat(101) });

    expect(messages(result)).toEqual({
      name: "Use uma única linha",
      company: "Use no máximo 100 caracteres",
    });
  });

  it("given valid fields, when parsed with either language, then they pass the same", () => {
    expect(portuguese.safeParse(valid).success).toBe(true);
    expect(contactFieldsSchema.safeParse(valid).success).toBe(true);
  });
});

describe("contactFieldsSchema", () => {
  it("given the route's schema, when a field is wrong, then its error is in English", () => {
    expect(messages(contactFieldsSchema.safeParse({ ...valid, name: "A" }))).toEqual({
      name: "Name must be at least 2 characters",
    });
  });
});
