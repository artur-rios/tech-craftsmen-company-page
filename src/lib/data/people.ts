import type { Dictionary } from "@/i18n/dictionaries";

export type PersonId = keyof Dictionary["about"]["people"];

export interface Person {
  /** Their text's key in the dictionaries (about.people): their role and bio in each language. */
  id: PersonId;
  name: string;
  website: string;
  photo: { src: string; width: number; height: number };
}

export const PEOPLE: Person[] = [
  {
    id: "artur-rios",
    name: "Artur Rios",
    website: "https://www.artur-rios.tech",
    photo: { src: "/people/artur-rios.jpg", width: 640, height: 903 },
  },
];
