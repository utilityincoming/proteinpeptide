import { films } from "@/lib/cinema";
import { profileModified } from "@/lib/profile-lessons";
import { trials } from "@/lib/trial-charts";
import { guides } from "@/lib/guides";
import type { MetadataRoute } from "next";
import { hasVerifiedClaims } from "@/lib/compound";
import { compounds } from "@/lib/catalog";
import { indexableComparisonPairs, comparisonModified } from "@/lib/compare-pairs";
import { classPath, hubs } from "@/lib/class-hubs";
import { absoluteUrl } from "@/lib/site";
import { contentDates } from "@/lib/content-dates";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/cinema", "/cinema/archives", "/cinema/classroom", "/cinema/the-chemical-conversation", ...films.map(f => "/cinema/" + f.slug), "/basics", "/complete-proteins", "/null-results", "/method", "/trust", "/brand", "/glossary", "/story",
    "/tools", "/compare", "/explore", "/molecular-reference", "/molecular-atlas", "/regulatory", "/clinical-research", "/trials", ...trials.map(t => t.path), "/topics", ...guides.map(g => g.path), "/sources", "/classes", ...hubs.map(h => classPath(h.meta.id))];

  return [
    ...pages.map(path => {
      const lastModified = contentDates[path];
      if (!lastModified) throw new Error(`Missing content date for ${path}`);
      return { url: absoluteUrl(path), lastModified };
    }),
    ...compounds.filter(hasVerifiedClaims).map(c => ({
      url: absoluteUrl(`/compounds/${c.slug}`), lastModified: profileModified(c),
    })),
    ...indexableComparisonPairs().map(pair => ({
      url: absoluteUrl(`/compare/${pair.slugs}`), lastModified: comparisonModified(pair.first, pair.second),
    })),
  ];
}
