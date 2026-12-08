import type { Locale } from "@/i18n/config";
import { en, type Dictionary } from "./en";
import { ptBr } from "./pt-br";

export type { Dictionary };

export const DICTIONARIES: Record<Locale, Dictionary> = {
  en,
  "pt-br": ptBr,
};

/** Fills a text's {name} placeholders: format("Visit {name}", { name: "X" }) is "Visit X". */
export function format(
  text: string,
  values: Record<string, string | number>,
): string {
  return text.replace(/\{(\w+)\}/g, (placeholder, key: string) =>
    key in values ? String(values[key]) : placeholder,
  );
}
