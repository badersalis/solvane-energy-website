import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/config";
import { SITE_INDEXABLE, SITE_NAME, abs } from "./site";

/**
 * Per-page metadata: canonical, hreflang (incl. x-default), Open Graph and robots.
 * `path` is locale-less and starts/ends with "/", e.g. "/solutions/storage/".
 */
export function pageMeta(lang: Locale, path: string, title: string | null, description: string): Metadata {
  const url = abs(`/${lang}${path}`);
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [l, abs(`/${l}${path}`)]));
  languages["x-default"] = abs(`/en${path}`);
  const fullTitle = title ? `${title} | ${SITE_NAME}` : undefined;
  return {
    ...(fullTitle ? { title: fullTitle } : {}),
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url,
      ...(fullTitle ? { title: fullTitle } : {}),
      description,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      images: [{ url: abs("/og.jpg"), width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: { card: "summary_large_image" },
    robots: SITE_INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  };
}
