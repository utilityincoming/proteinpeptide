/** Canonical origin for the site. Kept in one place so metadata, the sitemap,
 * robots rules, and structured data all agree. */
export const SITE_URL = "https://proteinpeptide.com";

/** Absolute URL for a site-relative path (e.g. "/method" or "/compounds/hgh"). */
export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

export const titleSuffix = " · Protein Peptide";

export function brandedTitle(title: string, suffix = titleSuffix) {
  return title.length + suffix.length <= 60 ? title + suffix : title;
}

export function pageMetadata(title: string, description: string, url: string) {
  const customCard = /^\/(topics|classes)\/[^/]+$/.test(url) || url === "/story" || url === "/glossary";
  const images = [{
    url: customCard ? `${url}/opengraph-image` : "/opengraph-image",
    width: 1200,
    height: 630,
    alt: customCard ? title : "Protein Peptide wordmark with evidence bracket. Protein and peptide catalog, 125 compounds.",
  }];
  return {
    title: { absolute: url === "/" ? title : brandedTitle(title) },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images, siteName: "Protein Peptide", type: "website" as const },
    twitter: { title, description, images, card: "summary_large_image" as const },
  };
}
