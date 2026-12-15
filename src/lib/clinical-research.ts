import { citedClaims, type Compound } from "./compound";
import { profileLayout } from "./profile-layout";
import { provenance } from "./provenance";

export function clinicalClaims(records: Compound[]) {
  return records.flatMap(record => {
    const { chart } = profileLayout(record);
    return citedClaims(record)
      .filter(c => c.tier === "clinical" && !c.placeholder)
      .map(c => {
        const { key, href } = provenance(c);
        const host = href && new URL(href).hostname;
        const source = host === "pubmed.ncbi.nlm.nih.gov" ? "PubMed"
          : host === "www.accessdata.fda.gov" ? "FDA"
          : host === "dailymed.nlm.nih.gov" ? "DailyMed"
          : host || "Other";
        return {
          chart: chart?.claim === c.id ? { trial: chart.trial, title: chart.title } : undefined,
          slug: record.slug, name: record.name, aliases: record.aliases,
          key, href, source, citation: c.source, date: c.date, id: c.id,
          text: c.summary ?? c.text, scope: c.scope, limitation: c.limitation,
        };
      });
  }).sort((a, b) => b.date.localeCompare(a.date) || a.name.localeCompare(b.name, "en"));
}

export type ClinicalClaim = ReturnType<typeof clinicalClaims>[number];

export function findClinical(rows: ClinicalClaim[], filters: { q: string; year: string; source: string; compound: string; chart?: string }) {
  const terms = filters.q.toLowerCase().split(/\s+/).filter(Boolean);
  return rows.filter(row => {
    if (filters.chart === "1" && !row.chart) return false;
    if (filters.source && row.source !== filters.source) return false;
    if (filters.year && row.date.slice(0, 4) !== filters.year) return false;
    if (filters.compound && row.slug !== filters.compound) return false;
    const text = [row.name, row.slug, ...row.aliases, row.citation, row.text, row.href, row.chart?.trial, row.chart?.title].join(" ").toLowerCase();
    return terms.every(term => text.includes(term));
  });
}
