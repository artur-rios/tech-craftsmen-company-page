import type { Dictionary } from "@/i18n/dictionaries";

export type SaasProjectId = keyof Dictionary["saas"]["projects"];

export interface SaasProject {
  /** Its text's key in the dictionaries (saas.projects): its name and description in each language. */
  id: SaasProjectId;
  /** The product's address, once it has one. */
  href?: string;
  /** Shown as "Coming soon" until its details are in. */
  comingSoon: boolean;
}

/** The company's own products. Placeholders until their details are written. */
export const SAAS_PROJECTS: SaasProject[] = [
  { id: "saas-1", comingSoon: true },
  { id: "saas-2", comingSoon: true },
  { id: "saas-3", comingSoon: true },
];
