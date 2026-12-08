import { Inter, Source_Serif_4 } from "next/font/google";

/** The wordmark's typeface (visual-identity/3-lockups): variable, so headings get their optical size. */
export const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-source-serif",
});

/** The typeface of "COMPANY" in the lockups, and of the text. */
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});
