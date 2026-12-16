import { TrialChart } from "./TrialChart";
import { JournalCorrection } from "./ClaimSource";
import { participantCount } from "@/lib/evidence-copy";
import { indexableComparisonPairs } from "@/lib/compare-pairs";
import Link from "next/link";
import type { Compound } from "@/lib/compound";
import { profileLayout } from "@/lib/profile-layout";

export const studyComparisons = {
  "semaglutide-vs-tirzepatide": {
    focus: "Weight loss and glucose control",
    separateStudy: {
      endpoint: "weight", name: "SURMOUNT-5", pmid: "40353578", weeks: 72, registry: "NCT05822830",
      groups: [["Tirzepatide", -20.2], ["Semaglutide", -13.7, "comparator"]],
    },
    pmids: ["33567185", "34170647"],
    intro: <>Of the two trials in the table, only <strong>SURPASS-2</strong> directly compared the drugs.
      Its primary endpoint was change in HbA1c, a measure of blood sugar control. The mean decline was greater in each tirzepatide group than in the semaglutide group.
      STEP 1 compared semaglutide with placebo for weight loss. See the <a className="text-nitrogen underline" href="#direct-weight">SURMOUNT-5 weight comparison</a> below.</>,
    designs: ["Placebo-controlled", "Head-to-head"],
    arms: ["Semaglutide vs placebo. Both groups received lifestyle support.",
      "Three tirzepatide groups vs one semaglutide group."],
    duration: ["Duration", "68 weeks", "40 weeks"],
    endpoints: ["Percentage change in body weight and the proportion of participants who lost at least 5% of their starting weight.", null],
    limits: ["STEP 1 excluded people with diabetes and did not include tirzepatide.",
      "Participants and investigators knew the assignments. The HbA1c result cannot establish which drug leads to more weight loss in people without diabetes."],
  },
  "dulaglutide-vs-liraglutide": {
    focus: "Cardiovascular outcomes and AWARD-6",
    separateStudy: {
      endpoint: "hba1c", name: "AWARD-6", pmid: "25018121", weeks: 26,
      groups: [["Dulaglutide", -1.42], ["Liraglutide", -1.36, "comparator"]],
    },
    pmids: ["31189511", "27295427"],
    intro: <>REWIND and LEADER each compared one drug with placebo. Differences in cardiovascular risk and follow-up prevent a direct ranking of the drugs.
      <strong> AWARD-6</strong> compared them directly on HbA1c at 26 weeks.</>,
    designs: ["Placebo-controlled", "Placebo-controlled"],
    arms: ["Dulaglutide vs placebo alongside existing diabetes treatment.",
      "Liraglutide vs placebo alongside standard care."],
    duration: ["Median follow-up", "5.4 years", "3.8 years"],
    endpoints: ["First nonfatal heart attack, nonfatal stroke or cardiovascular death. The trial counted deaths of unknown cause as cardiovascular deaths.",
      "Time to the first cardiovascular event among nonfatal heart attack, nonfatal stroke and cardiovascular death."],
    limits: ["The percentages cover the full follow-up period. They cannot be read as annual event rates.",
      "The combined endpoint alone cannot establish the effect on each type of event."],
  },
  "exenatide-vs-lixisenatide": {
    focus: "Cardiovascular outcomes and GetGoal-X",
    separateStudy: {
      endpoint: "hba1c", name: "GetGoal-X", pmid: "23698396", weeks: 24,
      groups: [["Lixisenatide", -0.79], ["Exenatide", -0.96, "comparator"]],
    },
    pmids: ["28910237", "26630143"],
    intro: <>EXSCEL and ELIXA compared each drug with placebo in different populations. <strong>GetGoal-X</strong> directly compared the drugs on HbA1c over 24 weeks. It cannot establish which drug prevents more cardiovascular events.</>,
    designs: ["Placebo-controlled", "Placebo-controlled"],
    arms: ["Extended-release exenatide vs placebo alongside usual care.", "Lixisenatide vs placebo alongside usual care."],
    duration: ["Median follow-up", "3.2 years", "25 months"],
    endpoints: ["First cardiovascular death, nonfatal heart attack or nonfatal stroke.",
      "Cardiovascular death, heart attack, stroke or hospitalization for unstable angina."],
    limits: ["The trial did not establish superiority over placebo. The result concerns extended-release exenatide.",
      "ELIXA included hospitalization for unstable angina in its endpoint. EXSCEL did not."],
  },
  "insulin-degludec-vs-insulin-detemir": {
    focus: "Cardiovascular safety and glucose control",
    pmids: ["28605603", "18204830"],
    intro: <>Both trials used <strong>insulin glargine</strong> as a comparator. Neither directly compared degludec with detemir, and the trials measured different outcomes.</>,
    designs: ["Double-blind", "Open-label"],
    arms: ["Insulin degludec vs insulin glargine U100.", "Insulin detemir vs insulin glargine alongside oral diabetes medicines."],
    duration: ["Assessment period", "Event-driven follow-up for cardiovascular events. Researchers also assessed HbA1c at 24 months.", "52 weeks"],
    endpoints: ["Time to the first major cardiovascular event, including cardiovascular death, nonfatal heart attack or nonfatal stroke.",
      "HbA1c at week 52, a measure of blood sugar control."],
    limits: ["Degludec met the noninferiority criterion. The trial did not establish superiority over glargine.",
      "The difference in HbA1c was not statistically significant. This endpoint cannot establish cardiovascular safety."],
  },
  "octreotide-vs-pasireotide": {
    focus: "Tumor progression and acromegaly control",
    pmids: ["19704057", "24423324"],
    intro: <>Only the <strong>acromegaly trial</strong> directly compared the two drugs. PROMID studied tumor progression in a different population and did not include pasireotide.</>,
    designs: ["Placebo-controlled", "Head-to-head"],
    arms: ["Long-acting octreotide vs placebo.", "Long-acting pasireotide vs long-acting octreotide."],
    duration: ["Assessment period", "Until tumor progression or death. The interim analysis included 67 progressions.", "12 months"],
    endpoints: ["Time to tumor progression.", "Proportion with both normal IGF-1 and growth hormone below 2.5 μg/L at month 12."],
    limits: ["Only 16 deaths had occurred. The interim analysis could not establish a survival benefit.",
      "Hormone control cannot establish an effect on tumor progression. Participants had no previous medical therapy for acromegaly."],
  },
} as const;

export function checkedStudyPair(first: Compound, second: Compound) {
  const key = `${first.slug}-vs-${second.slug}`;
  const pair = studyComparisons[key as keyof typeof studyComparisons];
  if (!pair) return null;
  const left = profileLayout(first).chart;
  const right = profileLayout(second).chart;
  // Keep study-specific descriptions paired with their checked publications.
  if (left?.pmid !== pair.pmids[0] || right?.pmid !== pair.pmids[1]) return null;

  const trials = [
    { record: first, chart: left, design: pair.designs[0] },
    { record: second, chart: right, design: pair.designs[1] },
  ];
  // Only classify the two displayed trials. The introduction may cite other studies.
  const direct = trials.filter(trial => trial.design === "Head-to-head");
  const context = direct.length
    ? `Direct comparison in this table · ${direct.map(t => t.chart.trial).join(" and ")}`
    : "No direct comparison in this table";
  const separate = "separateStudy" in pair ? pair.separateStudy : undefined;
  const shared = separate && trials.map(({ record }) => record.claims.find(claim =>
    claim.id === `pmid-${separate.pmid}` && claim.tier === "clinical" && !claim.placeholder &&
    claim.checkedOn && claim.url === `https://pubmed.ncbi.nlm.nih.gov/${separate.pmid}/`));
  const headToHead = separate && shared?.[0] && shared[1] &&
    shared[0].text === shared[1].text && shared[0].limitation === shared[1].limitation
    ? { ...separate, claim: shared[0] } : null;
  if (separate && !headToHead) return null;
  return { pair, trials, context, headToHead };
}

export function clinicalComparisons(pairs = indexableComparisonPairs()) {
  return Object.keys(studyComparisons).flatMap(key => {
    const match = pairs.find(p => p.slugs === key);
    if (!match) return [];
    const data = checkedStudyPair(match.first, match.second);
    return data ? [{ ...match, ...data }] : [];
  });
}

export function ClinicalStudyComparison({ studies }: { studies: NonNullable<ReturnType<typeof checkedStudyPair>> }) {
  const { pair, trials, context, headToHead } = studies;
  const weight = headToHead?.endpoint === "weight";
  const directId = weight ? "direct-weight" : "direct-hba1c";
  const rows = [
    ["Comparison", ...trials.map(({ chart, design }, index) => (
      <div key={chart.pmid}>
        <span className="mb-1 block font-semibold text-reference">{design}</span>
        {pair.arms[index]}
      </div>
    ))],
    ["Population", ...trials.map(({ chart }) => (
      <div key={chart.pmid}>
        <span className="mb-1 block font-semibold tabular-nums text-ink">{participantCount(chart.study.participants)} participants</span>
        {chart.study.population}
      </div>
    ))],
    pair.duration,
    ["Primary endpoints", pair.endpoints[0], pair.endpoints[1] ?? trials[1].chart.study.endpoint],
    ["Limitations", ...pair.limits],
  ] as const;

  return (
    <section id="clinical-studies" aria-labelledby="study-comparison-title" className="mt-7 scroll-mt-24">
      <h2 id="study-comparison-title" className="font-serif text-3xl">Clinical trials side by side</h2>
      <p data-study-context="" className="mt-3 inline-block rounded-lg bg-nitrogen-wash px-3 py-2 text-sm font-semibold text-ink">
        {context}
      </p>
      <p className="mt-2 leading-relaxed text-ink-soft">
        {pair.intro}
      </p>
      <div className="mt-4 -mx-2 rounded-xl border sm:mx-0 border-rule bg-paper-raised">
        <table aria-labelledby="study-comparison-title" className="w-full table-fixed border-separate border-spacing-0 text-left text-sm leading-relaxed text-ink-soft [overflow-wrap:anywhere] sm:text-base">
          <thead className="sticky top-[var(--sticky-header-offset,0px)] z-10">
            <tr>
              {trials.map(({ record, chart }) => (
                <th key={chart.pmid} scope="col" className="border-b-2 border-rule bg-paper-raised px-2.5 py-3 align-top first:rounded-tl-xl last:rounded-tr-xl last:border-l sm:px-5 sm:py-4">
                  <span className="block font-serif text-base font-normal leading-tight text-ink sm:text-2xl">{record.name}</span>
                  <span className="mt-1 block text-sm font-semibold leading-snug text-reference">{chart.trial}</span>
                </th>
              ))}
            </tr>
          </thead>
          {rows.map(([label, left, right]) => (
            <tbody key={label}>
              <tr>
                <th scope="rowgroup" colSpan={2} className="bg-nitrogen-wash px-2.5 py-2 text-sm font-semibold text-ink sm:px-5">{label}</th>
              </tr>
              <tr>
                {[left, right].map((text, index) => (
                  <td key={trials[index].chart.pmid} className="border-rule px-2.5 py-3 align-top last:border-l sm:px-5 sm:py-4">
                    {text}
                  </td>
                ))}
              </tr>
            </tbody>
          ))}
          <tfoot>
            <tr>
              {trials.map(({ record, chart }) => (
                <td key={chart.pmid} className="border-t border-rule px-2.5 py-1 align-top last:border-l sm:px-5">
                  <div className="flex flex-wrap gap-x-5 text-sm font-semibold text-nitrogen">
                    <Link href={`/compounds/${record.slug}#clinical-chart`} className="inline-flex min-h-11 items-center hover:underline">
                      View chart<span className="sr-only"> for {chart.trial}</span> →
                    </Link>
                    <a href={`https://pubmed.ncbi.nlm.nih.gov/${chart.pmid}/`} className="inline-flex min-h-11 items-center underline underline-offset-4">
                      PubMed<span className="sr-only"> for {chart.trial}</span>
                    </a>
                  </div>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
      {headToHead && (
        <aside aria-labelledby={directId} className="mt-5 rounded-xl border border-rule bg-paper-raised p-4 sm:p-6">
          <h3 id={directId} className="scroll-mt-24 font-serif text-2xl">
            {headToHead.name} · Direct comparison of {weight ? "weight change" : "HbA1c"}
          </h3>
          <p className="mt-2 leading-relaxed">{headToHead.claim.text}</p>
          <TrialChart chart={{
            trial: headToHead.name,
            caption: weight ? `Estimated mean change in body weight from baseline at week ${headToHead.weeks}` : `Estimated mean HbA1c change at week ${headToHead.weeks} in percentage points (pp)`,
            groups: headToHead.groups,
            unit: weight ? "%" : " pp", decimals: weight ? 1 : 2, scaleEnd: weight ? -24 : -2,
          }} />
          <p className="mt-3 border-l-2 border-reference pl-3 leading-relaxed text-ink-soft">
            {headToHead.claim.limitation}
            {!weight && " This separate trial cannot establish which drug prevents more cardiovascular events."}
          </p>
          <a className="mt-2 inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4"
            href={headToHead.claim.locator?.url ?? headToHead.claim.url}>
            {headToHead.claim.source}
          </a>
          {"registry" in headToHead && (
            <a href={`https://clinicaltrials.gov/study/${headToHead.registry}`}
              className="flex min-h-11 items-center text-sm text-nitrogen underline">
              Trial registration · {headToHead.registry}
            </a>
          )}
          <JournalCorrection claim={headToHead.claim} />
        </aside>
      )}
    </section>
  );
}
