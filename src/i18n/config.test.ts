import { describe, expect, it } from "vitest";
import {
  DEFAULT_LOCALE,
  LOCALES,
  isLocale,
  localizedHref,
  pagePath,
  routeLocale,
  switchLocalePath,
} from "./config";

describe("locales", () => {
  it("given the site, when its locales are read, then English is the default and Brazilian Portuguese the other", () => {
    expect(DEFAULT_LOCALE).toBe("en");
    expect(LOCALES).toEqual(["en", "pt-br"]);
  });

  it("given a segment, when it is checked, then only the site's locales are locales", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("pt-br")).toBe(true);
    expect(isLocale("pt-BR")).toBe(false);
    expect(isLocale("services")).toBe(false);
  });
});

describe("routeLocale", () => {
  it.each([
    ["/", "/en"],
    ["/services", "/en/services"],
    ["/about/", "/en/about/"],
    ["/contact", "/en/contact"],
  ])(
    "given the English address %s, when routed, then it is served by %s without changing the address",
    (pathname, served) => {
      expect(routeLocale(pathname)).toEqual({ kind: "rewrite", pathname: served });
    },
  );

  it.each(["/pt-br", "/pt-br/", "/pt-br/services"])(
    "given the Portuguese address %s, when routed, then it is served as it is",
    (pathname) => {
      expect(routeLocale(pathname)).toEqual({ kind: "next" });
    },
  );

  it.each([
    ["/en", "/"],
    ["/en/", "/"],
    ["/en/services", "/services"],
  ])(
    "given the prefixed English address %s, when routed, then it redirects to %s, its one address",
    (pathname, target) => {
      expect(routeLocale(pathname)).toEqual({ kind: "redirect", pathname: target });
    },
  );

  it("given a path that only starts like a locale, when routed, then it is an English page", () => {
    expect(routeLocale("/english")).toEqual({ kind: "rewrite", pathname: "/en/english" });
    expect(routeLocale("/pt-brx")).toEqual({ kind: "rewrite", pathname: "/en/pt-brx" });
  });
});

describe("localizedHref", () => {
  it.each([
    ["en", "/", "/"],
    ["en", "/services#devops", "/services#devops"],
    ["pt-br", "/", "/pt-br"],
    ["pt-br", "/services", "/pt-br/services"],
    ["pt-br", "/services#devops", "/pt-br/services#devops"],
  ] as const)(
    "given the locale %s and the link %s, when localized, then it is %s",
    (locale, href, expected) => {
      expect(localizedHref(locale, href)).toBe(expected);
    },
  );
});

describe("switchLocalePath", () => {
  it.each([
    ["/", "pt-br", "/pt-br"],
    ["/services", "pt-br", "/pt-br/services"],
    ["/pt-br", "en", "/"],
    ["/pt-br/about", "en", "/about"],
    ["/pt-br/about", "pt-br", "/pt-br/about"],
    ["/about", "en", "/about"],
  ] as const)(
    "given the page %s, when switched to %s, then the same page is at %s",
    (pathname, target, expected) => {
      expect(switchLocalePath(pathname, target)).toBe(expected);
    },
  );
});

describe("pagePath", () => {
  it.each([
    ["/", "/"],
    ["/en", "/"],
    ["/services", "/services"],
    ["/en/services", "/services"],
    ["/pt-br/services", "/services"],
    ["/pt-br", "/"],
  ])("given the address %s, when its page is read, then it is %s", (pathname, expected) => {
    expect(pagePath(pathname)).toBe(expected);
  });
});
