import { ToolJsonLd } from "@/components/ToolJsonLd";
import { itemList } from "@/lib/item-list";
import { ToolNav } from "@/components/ResearchTools";
import { getCompound } from "@/lib/catalog";
import { chartEndpoints } from "@/lib/clinical-research";
import { pageMetadata } from "@/lib/site";
import { trials } from "@/lib/trial-charts";
import { trialIndex } from "@/lib/trial-index";
import { TrialExplorer } from "./TrialExplorer";

export const metadata = pageMetadata(
  "Trial Explorer for peptides and proteins",
  "Search published peptide and protein studies by compound, phase, endpoint or year. Review sample sizes, trial designs, results and original sources.",
  "/trials",
);

// Additional search vocabulary for interventions, separate from reported outcomes.
const mechanisms: Record<string, string> = {
  setmelanotide: "MC4R melanocortin 4 receptor agonist",
  triptorelin: "GnRH agonist ovarian suppression",
  semaglutide: "GLP-1 receptor agonist incretin",
  tirzepatide: "GIP GLP-1 receptor agonist incretin",
  retatrutide: "GIP GLP-1 glucagon receptor agonist incretin",
  mazdutide: "GLP-1 glucagon receptor agonist",
  survodutide: "GLP-1 glucagon receptor agonist",
  cagrilintide: "amylin analogue",
  goserelin: "GnRH agonist",
  lanreotide: "somatostatin analogue",
  octreotide: "somatostatin analogue",
  pasireotide: "somatostatin analogue",
  linaclotide: "guanylate cyclase C agonist",
  plecanatide: "guanylate cyclase C agonist",
  teduglutide: "GLP-2 analogue",
  etelcalcetide: "calcimimetic calcium sensing receptor",
  bremelanotide: "melanocortin receptor agonist",
  afamelanotide: "melanocortin receptor agonist",
  ipamorelin: "ghrelin receptor agonist",
  tesamorelin: "growth hormone releasing hormone GHRH",
  desmopressin: "vasopressin analogue",
  abaloparatide: "PTH receptor agonist",
  teriparatide: "PTH receptor agonist",
};

export default function TrialsPage() {
  const rows = trials.map(chart => {
    const records = chart.arms.map(slug => getCompound(slug)!);
    const claim = records[0].claims.find(c => c.id === chart.claim)!;
    const info = trialIndex[chart.publicationId];
    const endpoint = chartEndpoints.find(group => group.publicationIds.includes(chart.publicationId))!.label;
    const terms = records.flatMap(r => [
      ...r.aliases, mechanisms[r.slug],
      ["liraglutide", "dulaglutide", "exenatide", "lixisenatide"].includes(r.slug) ? "GLP-1 receptor agonist incretin" : "",
    ]);
    return {
      name: chart.trial, path: chart.path, publicationId: chart.publicationId, sourceUrl: chart.sourceUrl, ids: info?.ids ?? [],
      compounds: records.map(r => r.name).join(" vs "),
      date: claim.date, year: claim.date.slice(0, 4), participants: chart.study.participants,
      phase: info?.phase ? `Phase ${info.phase}` : "Unknown", status: info?.status ?? "Unknown",
      endpoint, population: chart.population, focus: chart.title,
      terms: [...terms, chart.slug, chart.study.population, ...chart.groups.map(([label]) => label)].join(" "),
    };
  });
  return (
    <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
      <ToolNav current="/trials" />
      <ToolJsonLd metadata={metadata} list={itemList("Published trial reports", rows.slice().sort((a, b) => b.date.localeCompare(a.date) || a.name.localeCompare(b.name, "en")).map(r => ({ title: r.name, path: r.path })))} />
      <h1 className="mt-5 font-serif text-5xl tracking-tight text-ink">Trial Explorer</h1>
      <p className="mt-3 max-w-2xl text-lg text-ink-soft">Explore {rows.length} published reports by compound, condition, mechanism or study ID.</p>
      <details className="mb-5 mt-2 max-w-3xl text-sm text-ink-soft">
        <summary className="min-h-11 cursor-pointer py-3 font-semibold text-nitrogen">How to read phases, endpoints and registry status</summary>
        <p>Phase describes the stage of research. Phase 2 often explores effects and safety. Phase 3 usually tests a larger group. Phase 4 follows approval. An endpoint is the outcome researchers measure, such as weight change at a specific week.</p>
        <p className="mt-2">Each card represents one paper, which may cover several trials. Counts can include participants outside the final analysis. Compare results within a study because populations and follow-up differ.</p>
        <p className="mt-2">Registry status comes from ClinicalTrials.gov and the EU Clinical Trials Register as of December 16, 2026. Phase comes from the registry or publication. Unknown means the catalog lacks a confirmed value. The year refers to publication.</p>
      </details>
      <TrialExplorer rows={rows} />
    </div>
  );
}
