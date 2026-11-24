import type { MetadataRoute } from "next";
import { compounds } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/site";

/** Newest source date among a compound's claims, or undefined for a stub. */
function latestClaimDate(slug: string): string | undefined {
  const compound = compounds.find((entry) => entry.slug === slug);
  const dates = compound?.claims.map((claim) => claim.date).filter(Boolean) ?? [];
  if (dates.length === 0) return undefined;
  return dates.reduce((latest, date) => (date > latest ? date : latest));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/method"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/trust"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/glossary"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/story"), lastModified: now, changeFrequency: "yearly", priority: 0.5 },
  ];

  const compoundPages: MetadataRoute.Sitemap = compounds.map((compound) => ({
    url: absoluteUrl(`/compounds/${compound.slug}`),
    lastModified: latestClaimDate(compound.slug) ?? now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...compoundPages];
}
