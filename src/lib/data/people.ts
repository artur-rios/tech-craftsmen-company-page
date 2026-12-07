export interface Person {
  id: string;
  name: string;
  role: string;
  bio: string;
  website: string;
  photo: { src: string; width: number; height: number };
}

export const PEOPLE: Person[] = [
  {
    id: "artur-rios",
    name: "Artur Rios",
    role: "Founder",
    bio: "Senior software engineer with a decade of experience building back-end systems and full-stack applications, mostly with .NET and AWS, in the financial sector: foreign exchange, derivatives and payments.",
    website: "https://www.artur-rios.tech",
    photo: { src: "/people/artur-rios.jpg", width: 640, height: 903 },
  },
];
