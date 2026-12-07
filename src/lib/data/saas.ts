export interface SaasProject {
  id: string;
  name: string;
  description: string;
  /** The product's address, once it has one. */
  href?: string;
  /** Shown as "Coming soon" until its details are in. */
  comingSoon: boolean;
}

/** The company's own products. Placeholders until their details are written. */
export const SAAS_PROJECTS: SaasProject[] = [
  {
    id: "saas-1",
    name: "Product 1",
    description: "Details coming soon.",
    comingSoon: true,
  },
  {
    id: "saas-2",
    name: "Product 2",
    description: "Details coming soon.",
    comingSoon: true,
  },
  {
    id: "saas-3",
    name: "Product 3",
    description: "Details coming soon.",
    comingSoon: true,
  },
];
