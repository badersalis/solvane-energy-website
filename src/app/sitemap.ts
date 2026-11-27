import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { solutions } from "@/content/solutions";
import { locales } from "@/i18n/config";
import { SITE_INDEXABLE, abs } from "@/lib/site";

export const dynamic = "force-static";

const PATHS = [
  "/",
  "/solutions/",
  ...solutions.map((s) => `/solutions/${s.slug}/`),
  "/projects/",
  ...projects.map((p) => `/projects/${p.slug}/`),
  "/estimator/",
  "/about/",
  "/contact/",
  "/privacy/",
];

/** Every localised page with hreflang alternates. Empty while the concept site is noindex (D-010). */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_INDEXABLE) return [];
  const lastModified = new Date("2026-11-27");
  return PATHS.flatMap((path) =>
    locales.map((lang) => ({
      url: abs(`/${lang}${path}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : path.split("/").length > 3 ? 0.6 : 0.8,
      alternates: {
        languages: Object.fromEntries([...locales.map((l) => [l, abs(`/${l}${path}`)]), ["x-default", abs(`/en${path}`)]]),
      },
    })),
  );
}
