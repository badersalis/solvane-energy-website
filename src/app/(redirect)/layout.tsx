import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Solvane Energy",
  robots: { index: false, follow: false },
};

export default function RedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-forest">{children}</body>
    </html>
  );
}
