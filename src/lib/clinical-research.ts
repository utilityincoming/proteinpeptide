import { citedClaims, type Compound } from "./compound";
import { normalizeSearch } from "./search-text";
import { profileLayout } from "./profile-layout";
import { provenance } from "./provenance";

// Classify the plotted outcome by publication. A paper can also support
// unrelated claims on other records, which must not inherit its chart.
export const chartEndpoints = [
  { id: "lh-surge", label: "Premature LH surge", pmids: ["18054932"] },
  { id: "adverse-events", label: "Participants reporting adverse events", pmids: ["16352683"] },
  { id: "gh-peak", label: "Peak growth hormone concentration", pmids: ["9156035"] },
  { id: "bone-mineral", label: "Bone mineral content", pmids: ["12679453"] },
  { id: "scale-response", label: "Rating scale response", pmids: ["26356395"] },
  { id: "pelvic-pain", label: "Pelvic pain score", pmids: ["21300339"] },
  { id: "meal-intake", label: "Test meal energy intake", pmids: ["15699539"] },
  { id: "gh-response", label: "Integrated growth hormone response", pmids: ["9509075"] },
  { id: "lh-response", label: "Luteinizing hormone concentration", pmids: ["21632807"] },
  { id: "relapse-free", label: "Relapse-free survival", pmids: ["8558223"] },
  { id: "weight-response", label: "At least 10% weight loss", pmids: ["33137293"] },
  { id: "menstrual-resumption", label: "Menstrual resumption", pmids: ["26720025"] },
  { id: "cardiovascular", label: "Cardiovascular events", pmids: ["28605603", "31189511", "28910237", "26630143", "27295427"] },
  { id: "hba1c", label: "Glucose control (HbA1c)", pmids: ["18204830", "27222510", "34170647", "25018121", "23698396", "25011946", "24443830"] },
  { id: "visceral-fat", label: "Visceral fat area", pmids: ["20554713"] },
  { id: "nocturia", label: "Nighttime urination", pmids: ["31397969"] },
  { id: "solid-meal", label: "Time to tolerate a solid meal", pmids: ["25331030"] },
  { id: "pth", label: "Parathyroid hormone response", pmids: ["28097355"] },
  { id: "weight", label: "Weight change", pmids: ["33567185", "40353578", "37366315", "34798060", "38330987", "38092790"] },
  { id: "wound-closure", label: "Complete wound closure", pmids: ["9589248", "29902542", "34687253"] },
  { id: "hypoglycemia", label: "Hypoglycemic episodes", pmids: ["9000704"] },
  { id: "death-cardiovascular", label: "Death or cardiovascular event", pmids: ["17108343"] },
  { id: "mortality", label: "All-cause mortality", pmids: ["39814420"] },
  { id: "parenteral-support", label: "Parenteral support volume", pmids: ["22982184"] },
  { id: "bowel-response", label: "Sustained bowel response", pmids: ["28169285", "21830967"] },
  { id: "postpartum-bleeding", label: "Blood loss or additional uterotonics", pmids: ["29949473"] },
  { id: "sunlight", label: "Pain-free sunlight exposure", pmids: ["26132941"] },
  { id: "desire", label: "Sexual desire score", pmids: ["31599840"] },
  { id: "relapses", label: "Multiple sclerosis relapses", pmids: ["9820297"] },
  { id: "glucose-recovery", label: "Glucose recovery", pmids: ["26681725"] },
  { id: "stroke", label: "Fatal or nonfatal stroke", pmids: ["19880844"] },
  { id: "acromegaly", label: "Biochemical control in acromegaly", pmids: ["24423324"] },
  { id: "vertebral-fractures", label: "New vertebral fractures", pmids: ["11346808", "27533157", "10996576"] },
  { id: "ovarian-failure", label: "Ovarian failure", pmids: ["25738668"] },
  { id: "febrile-neutropenia", label: "Febrile neutropenia", pmids: ["15718314", "1711156"] },
  { id: "oral-mucositis", label: "Severe oral mucositis", pmids: ["15602019"] },
  { id: "progression-free-survival", label: "Progression-free survival", pmids: ["25014687"] },
  { id: "tumor-progression", label: "Time to tumor progression", pmids: ["19704057"] },
];

export function clinicalClaims(records: Compound[]) {
  return records.flatMap(record => {
    const { studies } = profileLayout(record);
    return citedClaims(record)
      .filter(c => c.tier === "clinical" && !c.placeholder)
      .map(c => {
        const chart = studies.find(study => study.finding.id === c.id)?.chart;
        const endpoint = chart && chartEndpoints.find(group => group.pmids.includes(chart.pmid))?.id;
        const { key, href } = provenance(c);
        const host = href && new URL(href).hostname;
        const source = host === "pubmed.ncbi.nlm.nih.gov" ? "PubMed"
          : host === "www.accessdata.fda.gov" ? "FDA"
          : host === "dailymed.nlm.nih.gov" ? "DailyMed"
          : host || "Other";
        return {
          chart: chart ? {
            trial: chart.trial, title: chart.title, endpoint, path: chart.path, pmid: chart.pmid,
            population: chart.population, comparator: chart.comparator, duration: chart.duration,
          } : undefined,
          slug: record.slug, name: record.name, aliases: record.aliases,
          key, href, source, citation: c.source, date: c.date, id: c.id,
          text: c.summary ?? c.text, scope: c.scope, limitation: c.limitation,
        };
      });
  }).sort((a, b) => b.date.localeCompare(a.date) || a.name.localeCompare(b.name, "en"));
}

export type ClinicalClaim = ReturnType<typeof clinicalClaims>[number];

export function findClinical<T extends ClinicalClaim>(rows: T[], filters: { q: string; year: string; source: string; compound: string; chart?: string; endpoint?: string; population?: string; comparator?: string; duration?: string }) {
  const terms = normalizeSearch(filters.q).split(/\s+/).filter(Boolean);
  return rows.filter(row => {
    for (const key of ["population", "comparator", "duration"] as const) {
      if (filters[key] && row.chart?.[key] !== filters[key]) return false;
    }
    if (filters.endpoint && row.chart?.endpoint !== filters.endpoint) return false;
    if (filters.chart === "1" && !row.chart) return false;
    if (filters.source && row.source !== filters.source) return false;
    if (filters.year && row.date.slice(0, 4) !== filters.year) return false;
    if (filters.compound && row.slug !== filters.compound) return false;
    const text = normalizeSearch([row.name, row.slug, ...row.aliases, row.citation, row.text, row.href, row.chart?.trial, row.chart?.title].join(" "));
    return terms.every(term => text.includes(term));
  });
}
