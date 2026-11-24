/** Canonical origin for the site. Kept in one place so metadata, the sitemap,
 * robots rules, and structured data all agree. */
export const SITE_URL = "https://proteinpeptide.com";

/** Absolute URL for a site-relative path (e.g. "/method" or "/compounds/hgh"). */
export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}
