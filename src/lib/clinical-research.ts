import { humanStudies } from "./human-studies";
import { citedClaims, type Compound } from "./compound";
import { toCsv } from "./csv";
import { absoluteUrl } from "./site";
import { normalizeSearch } from "./search-text";
import { profileLayout } from "./profile-layout";
import { provenance } from "./provenance";

// Classify the plotted outcome by publication. A paper can also support
// unrelated claims on other records, which must not inherit its chart.
export const chartEndpoints = [
  { id: "reference-measurements", label: "Protein levels and enzyme activity", publicationIds: [...new Set(Object.values(humanStudies)
    .filter(s => s.chart && s.chart.unit !== " people").map(s => s.pmid))] },
  { id: "globin-variants", label: "Globin variants", publicationIds: ["34951342", "37782073"] },
  { id: "fasting-hormones", label: "Fasting hormone concentrations", publicationIds: ["21593292", "35723225"] },
  { id: "blood-levels", label: "Blood concentrations by group", publicationIds: ["37991698", "34525397", "29212276"] },
  { id: "exercise-markers", label: "Blood markers and exercise", publicationIds: ["33473109", "39895162"] },
  { id: "knee-survey", label: "Self-reported knee pain", publicationIds: ["34324435"] },
  { id: "ulcer-healing", label: "Peptic ulcer healing", publicationIds: ["12459874"] },
  { id: "height-velocity", label: "Height velocity", publicationIds: ["17192294", "8772599"] },
  { id: "serum-cortisol", label: "Stimulated serum cortisol", publicationIds: ["30256074"] },
  { id: "menarche", label: "Menarche after implant removal", publicationIds: ["24433825"] },
  { id: "serious-events", label: "Serious adverse events", publicationIds: ["10.4021/jem157w"] },
  { id: "sleep-onset", label: "Time to fall asleep", publicationIds: ["3622582"] },
  { id: "melatonin", label: "Urinary melatonin metabolite", publicationIds: ["33280326"] },
  { id: "ulcer-area", label: "Median ulcer area closure", publicationIds: ["17147644"] },
  { id: "rigidity", label: "Duration of penile rigidity", publicationIds: ["9679884"] },
  { id: "alternative-therapy", label: "Need for alternative therapy", publicationIds: ["9389816"] },
  { id: "lh-surge", label: "Premature LH surge", publicationIds: ["18054932", "16361296"] },
  { id: "adverse-events", label: "Participants reporting adverse events", publicationIds: ["16352683"] },
  { id: "gh-peak", label: "Peak growth hormone concentration", publicationIds: ["9156035"] },
  { id: "bone-mineral", label: "Bone mineral content", publicationIds: ["12679453"] },
  { id: "scale-response", label: "Rating scale response", publicationIds: ["26356395"] },
  { id: "pelvic-pain", label: "Pelvic pain score", publicationIds: ["21300339"] },
  { id: "meal-intake", label: "Test meal energy intake", publicationIds: ["15699539"] },
  { id: "gh-response", label: "Integrated growth hormone response", publicationIds: ["9509075"] },
  { id: "lh-response", label: "Luteinizing hormone concentration", publicationIds: ["21632807"] },
  { id: "relapse-free", label: "Relapse-free survival", publicationIds: ["8558223"] },
  { id: "weight-response", label: "At least 10% weight loss", publicationIds: ["33137293"] },
  { id: "menstrual-resumption", label: "Menstrual resumption", publicationIds: ["26720025"] },
  { id: "cardiovascular", label: "Cardiovascular events", publicationIds: ["28605603", "31189511", "28910237", "26630143", "27295427"] },
  { id: "hba1c", label: "Glucose control (HbA1c)", publicationIds: ["18204830", "27222510", "34170647", "25018121", "23698396", "25011946", "24443830"] },
  { id: "visceral-fat", label: "Visceral fat area", publicationIds: ["20554713"] },
  { id: "nocturia", label: "Nighttime urination", publicationIds: ["31397969"] },
  { id: "solid-meal", label: "Time to tolerate a solid meal", publicationIds: ["25331030"] },
  { id: "pth", label: "Parathyroid hormone response", publicationIds: ["28097355"] },
  { id: "weight", label: "Weight change", publicationIds: ["33567185", "40353578", "37366315", "34798060", "38330987", "38092790"] },
  { id: "wound-closure", label: "Complete wound closure", publicationIds: ["9589248", "29902542", "34687253"] },
  { id: "hypoglycemia", label: "Hypoglycemic episodes", publicationIds: ["9000704"] },
  { id: "death-cardiovascular", label: "Death or cardiovascular event", publicationIds: ["17108343"] },
  { id: "mortality", label: "All-cause mortality", publicationIds: ["39814420"] },
  { id: "parenteral-support", label: "Parenteral support volume", publicationIds: ["22982184"] },
  { id: "bowel-response", label: "Sustained bowel response", publicationIds: ["28169285", "21830967"] },
  { id: "postpartum-bleeding", label: "Blood loss or additional uterotonics", publicationIds: ["29949473"] },
  { id: "sunlight", label: "Pain-free sunlight exposure", publicationIds: ["26132941"] },
  { id: "desire", label: "Sexual desire score", publicationIds: ["31599840"] },
  { id: "relapses", label: "Multiple sclerosis relapses", publicationIds: ["9820297"] },
  { id: "glucose-recovery", label: "Glucose recovery", publicationIds: ["26681725"] },
  { id: "stroke", label: "Fatal or nonfatal stroke", publicationIds: ["19880844"] },
  { id: "acromegaly", label: "Biochemical control in acromegaly", publicationIds: ["24423324"] },
  { id: "vertebral-fractures", label: "New vertebral fractures", publicationIds: ["11346808", "27533157", "10996576"] },
  { id: "ovarian-failure", label: "Ovarian failure", publicationIds: ["25738668"] },
  { id: "febrile-neutropenia", label: "Febrile neutropenia", publicationIds: ["15718314", "1711156"] },
  { id: "oral-mucositis", label: "Severe oral mucositis", publicationIds: ["15602019"] },
  { id: "progression-free-survival", label: "Progression-free survival", publicationIds: ["25014687"] },
  { id: "tumor-progression", label: "Time to tumor progression", publicationIds: ["19704057"] },
];

export function clinicalClaims(records: Compound[]) {
  return records.flatMap(record => {
    const { studies, observation } = profileLayout(record);
    return citedClaims(record)
      .filter(c => c.tier === "clinical" && !c.placeholder)
      .map(c => {
        const chart = observation?.finding.id === c.id ? observation.chart : studies.find(study => study.finding.id === c.id)?.chart;
        const endpoint = chart && chartEndpoints.find(group => group.publicationIds.includes(chart.publicationId))?.id;
        const { key, href } = provenance(c);
        const host = href && new URL(href).hostname;
        const source = host === "pubmed.ncbi.nlm.nih.gov" ? "PubMed"
          : host === "www.accessdata.fda.gov" ? "FDA"
          : host === "dailymed.nlm.nih.gov" ? "DailyMed"
          : host || "Other";
        return {
          chart: chart ? {
            profileOnly: !("arms" in chart), trial: chart.trial, title: chart.title, endpoint, path: chart.path, publicationId: chart.publicationId,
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

export function clinicalCsv(rows: readonly ClinicalClaim[]) {
  return toCsv([
    ["Compound", "Claim", "Limitation", "Trial", "Chart outcome", "Source", "Source URL", "Source date", "Scope", "Claim link"],
    ...rows.map(row => [row.name, row.text, row.limitation, row.chart?.trial, row.chart?.title, row.citation, row.href,
      row.date, row.scope, absoluteUrl(`/compounds/${row.slug}#claim-${row.id}`)]),
  ]);
}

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
    const text = normalizeSearch([row.name, row.slug, ...row.aliases, row.citation, row.text, row.href, row.chart?.publicationId, row.chart?.trial, row.chart?.title].join(" "));
    return terms.every(term => text.includes(term));
  });
}
