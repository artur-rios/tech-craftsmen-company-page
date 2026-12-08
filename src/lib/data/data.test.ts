import { describe, expect, it } from "vitest";
import { SERVICES } from "./services";
import { SAAS_PROJECTS } from "./saas";
import { PEOPLE } from "./people";
import { SERVICE_ICON_MAP } from "@/lib/icon-map";

describe("services", () => {
  it("given the services, when listed, then they are the four the company offers", () => {
    expect(SERVICES.map((service) => service.id)).toEqual([
      "custom-software",
      "cloud-consulting",
      "devops",
      "on-demand-projects",
    ]);
  });

  it("given each service, when its icon is looked up, then it has one of its own", () => {
    for (const service of SERVICES) {
      expect(SERVICE_ICON_MAP[service.icon], service.id).toBeDefined();
    }
  });

  it("given each service, when its anchor is built, then it is unique", () => {
    const ids = SERVICES.map((service) => service.id);

    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("SaaS projects", () => {
  it("given the SaaS section, when it is read, then it has three projects", () => {
    expect(SAAS_PROJECTS).toHaveLength(3);
  });

  it("given a project with no details yet, when it is read, then it says so and links nowhere", () => {
    for (const project of SAAS_PROJECTS.filter((p) => p.comingSoon)) {
      expect(project.href, project.id).toBeUndefined();
    }
  });
});

describe("people", () => {
  it("given the people, when listed, then the company is Artur Rios's initiative", () => {
    expect(PEOPLE).toHaveLength(1);
    expect(PEOPLE[0].name).toBe("Artur Rios");
    expect(PEOPLE[0].id).toBe("artur-rios");
    expect(PEOPLE[0].website).toBe("https://www.artur-rios.tech");
  });

  it("given a person, when the photo is read, then it is served from the public folder with its size", () => {
    for (const person of PEOPLE) {
      expect(person.photo.src).toMatch(/^\/people\/.+\.jpg$/);
      expect(person.photo.width).toBeGreaterThan(0);
      expect(person.photo.height).toBeGreaterThan(0);
    }
  });
});
