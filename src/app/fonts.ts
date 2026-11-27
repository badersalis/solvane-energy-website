import { Geist } from "next/font/google";

// Self-hosted at build time by next/font: no runtime request to Google.
export const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});
