import type { MetadataRoute } from "next";
import { hasVerifiedClaims } from "@/lib/compound";
import { compounds } from "@/lib/catalog";
import { indexableComparisonPairs } from "@/lib/compare-pairs";
import { classPath, hubs } from "@/lib/class-hubs";
import { absoluteUrl } from "@/lib/site";

/** Newest source date among a compound's claims, or undefined for a stub. */
function latestClaimDate(slug: string): string | undefined {
  const compound = compounds.find((entry) => entry.slug === slug);
  const dates = compound?.claims.filter((claim) => !claim.placeholder && claim.source.trim()).map((claim) => claim.date).filter(Boolean) ?? [];
  if (dates.length === 0) return undefined;
  return dates.reduce((latest, date) => (date > latest ? date : latest));
}

const STATIC_LAST_MODIFIED = "2026-11-24";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: STATIC_LAST_MODIFIED, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/basics"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/method"), lastModified: STATIC_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/trust"), lastModified: STATIC_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/glossary"), lastModified: STATIC_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/story"), lastModified: STATIC_LAST_MODIFIED, changeFrequency: "yearly", priority: 0.5 },
    { url: absoluteUrl("/compare"), lastModified: STATIC_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.5 },
  ];

  const compoundPages: MetadataRoute.Sitemap = compounds.filter(hasVerifiedClaims).map((compound) => ({
    url: absoluteUrl(`/compounds/${compound.slug}`),
    lastModified: latestClaimDate(compound.slug) ?? STATIC_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const comparePages: MetadataRoute.Sitemap = indexableComparisonPairs().map((pair) => ({
    url: absoluteUrl(`/compare/${pair.slugs}`),
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticPages, ...["/sources", "/classes", ...hubs.map(h => classPath(h.meta.id))].map(path => ({url: absoluteUrl(path)})), ...compoundPages, ...comparePages];
}
