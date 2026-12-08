import { describe, expect, it } from "vitest";
import { LOCALES } from "@/i18n/config";
import { SERVICES } from "@/lib/data/services";
import { SAAS_PROJECTS } from "@/lib/data/saas";
import { PEOPLE } from "@/lib/data/people";
import { DICTIONARIES, format } from ".";

/** Every path to a text in a dictionary ("nav.home", "home.features.0.title"), with its value. */
function texts(value: unknown, path = ""): Map<string, string> {
  const found = new Map<string, string>();

  if (typeof value === "string") {
    found.set(path, value);
    return found;
  }

  for (const [key, child] of Object.entries(value as object)) {
    for (const entry of texts(child, path ? `${path}.${key}` : key)) {
      found.set(...entry);
    }
  }

  return found;
}

const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe("dictionaries", () => {
  const english = texts(DICTIONARIES.en);

  it.each(LOCALES)(
    "given the %s dictionary, when compared with English, then it has the same texts, arrays included",
    (locale) => {
      expect([...texts(DICTIONARIES[locale]).keys()].sort()).toEqual([...english.keys()].sort());
    },
  );

  it.each(LOCALES)("given the %s dictionary, when read, then no text is empty", (locale) => {
    for (const [path, text] of texts(DICTIONARIES[locale])) {
      expect(text.trim(), `${locale}: ${path}`).not.toBe("");
    }
  });

  it.each(LOCALES)(
    "given the %s dictionary, when its placeholders are read, then they are English's",
    (locale) => {
      for (const [path, text] of texts(DICTIONARIES[locale])) {
        expect(placeholders(text), `${locale}: ${path}`).toEqual(placeholders(english.get(path)!));
      }
    },
  );

  it.each(LOCALES)(
    "given the %s dictionary, when the data is listed, then every service, product and person has its text and no other",
    (locale) => {
      const dictionary = DICTIONARIES[locale];

      expect(Object.keys(dictionary.services.items).sort()).toEqual(SERVICES.map((s) => s.id).sort());
      expect(Object.keys(dictionary.saas.projects).sort()).toEqual(SAAS_PROJECTS.map((p) => p.id).sort());
      expect(Object.keys(dictionary.about.people).sort()).toEqual(PEOPLE.map((p) => p.id).sort());
    },
  );
});

describe("format", () => {
  it("given a text with placeholders, when formatted, then each is replaced by its value", () => {
    expect(format("At least {min}, at most {max}", { min: 2, max: 100 })).toBe("At least 2, at most 100");
  });

  it("given a placeholder without a value, when formatted, then it is left as it is", () => {
    expect(format("Visit {name}", {})).toBe("Visit {name}");
  });
});
