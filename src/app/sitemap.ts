import { guides } from "@/lib/guides";
import type { MetadataRoute } from "next";
import { hasVerifiedClaims } from "@/lib/compound";
import { compounds } from "@/lib/catalog";
import { indexableComparisonPairs } from "@/lib/compare-pairs";
import { classPath, hubs } from "@/lib/class-hubs";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/basics", "/method", "/trust", "/glossary", "/story",
    "/compare", ...guides.map(g => g.path), "/sources", "/classes", ...hubs.map(h => classPath(h.meta.id))];

  // Omit lastmod when no editorial revision date is available for a page.
  return [
    ...pages.map(path => ({ url: absoluteUrl(path) })),
    ...compounds.filter(hasVerifiedClaims).map(c => ({
      url: absoluteUrl(`/compounds/${c.slug}`), lastModified: c.lastReviewed,
    })),
    ...indexableComparisonPairs().map(pair => ({ url: absoluteUrl(`/compare/${pair.slugs}`) })),
  ];
}
