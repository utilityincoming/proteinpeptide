import { citedClaims, type Compound } from "./compound";
import { profileLayout } from "./profile-layout";
import { provenance } from "./provenance";

// Classify the plotted outcome by publication. A paper can also support
// unrelated claims on other records, which must not inherit its chart.
export const chartEndpoints = [
  { id: "cardiovascular", label: "Cardiovascular events", pmids: ["28605603", "31189511", "28910237", "26630143", "27295427"] },
  { id: "hba1c", label: "Glucose control (HbA1c)", pmids: ["18204830", "27222510", "34170647"] },
  { id: "weight", label: "Weight change", pmids: ["33567185"] },
  { id: "acromegaly", label: "Biochemical control in acromegaly", pmids: ["24423324"] },
  { id: "constipation-response", label: "Durable response in constipation", pmids: ["28169285"] },
  { id: "vertebral-fractures", label: "New vertebral fractures", pmids: ["11346808", "27533157", "10996576"] },
  { id: "ovarian-failure", label: "Ovarian failure", pmids: ["25738668"] },
  { id: "febrile-neutropenia", label: "Febrile neutropenia", pmids: ["15718314", "1711156"] },
  { id: "oral-mucositis", label: "Severe oral mucositis", pmids: ["15602019"] },
  { id: "progression-free-survival", label: "Progression-free survival", pmids: ["25014687"] },
  { id: "tumor-progression", label: "Time to tumor progression", pmids: ["19704057"] },
];

export function clinicalClaims(records: Compound[]) {
  return records.flatMap(record => {
    const { chart } = profileLayout(record);
    const endpoint = chart && chartEndpoints.find(group => group.pmids.includes(chart.pmid))?.id;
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
          chart: chart?.claim === c.id ? { trial: chart.trial, title: chart.title, endpoint } : undefined,
          slug: record.slug, name: record.name, aliases: record.aliases,
          key, href, source, citation: c.source, date: c.date, id: c.id,
          text: c.summary ?? c.text, scope: c.scope, limitation: c.limitation,
        };
      });
  }).sort((a, b) => b.date.localeCompare(a.date) || a.name.localeCompare(b.name, "en"));
}

export type ClinicalClaim = ReturnType<typeof clinicalClaims>[number];

export function findClinical<T extends ClinicalClaim>(rows: T[], filters: { q: string; year: string; source: string; compound: string; chart?: string; endpoint?: string }) {
  const terms = filters.q.toLowerCase().split(/\s+/).filter(Boolean);
  return rows.filter(row => {
    if (filters.endpoint && row.chart?.endpoint !== filters.endpoint) return false;
    if (filters.chart === "1" && !row.chart) return false;
    if (filters.source && row.source !== filters.source) return false;
    if (filters.year && row.date.slice(0, 4) !== filters.year) return false;
    if (filters.compound && row.slug !== filters.compound) return false;
    const text = [row.name, row.slug, ...row.aliases, row.citation, row.text, row.href, row.chart?.trial, row.chart?.title].join(" ").toLowerCase();
    return terms.every(term => text.includes(term));
  });
}
