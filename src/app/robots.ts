import type { MetadataRoute } from "next";
import { SITE_INDEXABLE, abs } from "@/lib/site";

export const dynamic = "force-static";

/**
 * Note: on a GitHub Pages *project* site this file is served at /<repo>/robots.txt,
 * which crawlers do not read; the per-page <meta name="robots"> tags carry the
 * real directive there. On a custom domain or user site it works as-is.
 */
export default function robots(): MetadataRoute.Robots {
  if (!SITE_INDEXABLE) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: abs("/sitemap.xml"),
  };
}
