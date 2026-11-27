/**
 * Deployment settings. Override at build time:
 *   NEXT_PUBLIC_SITE_URL       absolute origin + base path, e.g. https://badersalis.github.io/solvane-energy-website
 *   NEXT_PUBLIC_SITE_INDEXABLE "true" to allow search engines (default false: fictional brand, D-010)
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://badersalis.github.io/sunrock-energy-website").replace(/\/$/, "");
export const SITE_INDEXABLE = process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true";
export const SITE_NAME = "Solvane Energy";

export const abs = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
