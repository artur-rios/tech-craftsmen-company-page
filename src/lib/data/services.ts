import type { Dictionary } from "@/i18n/dictionaries";

export type ServiceId = keyof Dictionary["services"]["items"];

export interface Service {
  /** Its anchor on the services page, and its text's key in the dictionaries (services.items). */
  id: ServiceId;
  icon: string;
  technologies: string[];
}

/** The services, in the order they are shown. Their text is in src/i18n/dictionaries. */
export const SERVICES: Service[] = [
  {
    id: "custom-software",
    icon: "Code2",
    technologies: [
      ".NET",
      "C#",
      "TypeScript",
      "React",
      "Angular",
      "Next.js",
      "Flutter",
      "PostgreSQL",
    ],
  },
  {
    id: "cloud-consulting",
    icon: "Cloud",
    technologies: ["AWS", "Azure", "Docker", "PostgreSQL", "Redis"],
  },
  {
    id: "devops",
    icon: "GitFork",
    technologies: ["Jenkins", "Azure DevOps", "Docker", "Traefik", "Linux"],
  },
  {
    id: "on-demand-projects",
    icon: "FolderKanban",
    technologies: [],
  },
];
