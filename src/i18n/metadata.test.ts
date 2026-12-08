import { describe, expect, it } from "vitest";
import { pageMetadata } from "./metadata";

describe("pageMetadata", () => {
  it("given an English page, when its metadata is built, then its address is the plain one and it names both languages", () => {
    const metadata = pageMetadata("en", "/services", "Services | X", "About services");

    expect(metadata.title).toBe("Services | X");
    expect(metadata.description).toBe("About services");
    expect(metadata.alternates).toEqual({
      canonical: "/services",
      languages: { en: "/services", "pt-BR": "/pt-br/services", "x-default": "/services" },
    });
    expect(metadata.openGraph).toMatchObject({ locale: "en", url: "/services", title: "Services | X" });
  });

  it("given the Portuguese home page, when its metadata is built, then its address is /pt-br", () => {
    const metadata = pageMetadata("pt-br", "/", "Início", "Descrição");

    expect(metadata.alternates).toEqual({
      canonical: "/pt-br",
      languages: { en: "/", "pt-BR": "/pt-br", "x-default": "/" },
    });
    expect(metadata.openGraph).toMatchObject({ locale: "pt_BR", url: "/pt-br" });
  });
});
