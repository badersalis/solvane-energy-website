import type { Metadata } from "next";
import "./globals.css";
import { geist } from "./fonts";
import { Logo } from "@/components/brand/Logo";
import en from "@/i18n/dictionaries/en";
import fr from "@/i18n/dictionaries/fr";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "404 | Solvane Energy",
  robots: { index: false, follow: false },
};

/** Bilingual 404 for unmatched URLs (multiple root layouts → global-not-found). */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${geist.variable} antialiased`}>
      <body className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-forest px-5 text-white">
        <div aria-hidden="true" className="absolute -top-40 -left-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-lagoon/25 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-40 -bottom-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-electric/20 blur-3xl" />
        <main className="w-full max-w-[640px] py-20">
          <Logo />
          <p className="tabular mt-16 text-[clamp(5rem,18vw,9rem)] leading-none font-semibold tracking-tight text-turquoise">404</p>
          <div className="mt-8 grid gap-10 sm:grid-cols-2">
            {[
              { t: en.notFound, href: asset("/en/"), lang: "en" },
              { t: fr.notFound, href: asset("/fr/"), lang: "fr" },
            ].map(({ t, href, lang }) => (
              <section key={lang} lang={lang}>
                <h1 className="text-2xl font-semibold tracking-tight text-balance">{t.title}</h1>
                <p className="mt-3 text-white/70">{t.text}</p>
                <a href={href} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-white px-6 font-medium text-ink hover:bg-mist">
                  {t.cta}
                </a>
              </section>
            ))}
          </div>
        </main>
      </body>
    </html>
  );
}
