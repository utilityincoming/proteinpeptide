import Link from "next/link";
import type { Compound } from "@/lib/compound";
import { profileLayout } from "@/lib/profile-layout";

export const studyComparisons = {
  "semaglutide-vs-tirzepatide": {
    pmids: ["33567185", "34170647"],
    intro: <>Of these two trials, only <strong>SURPASS-2</strong> directly compared the drugs.
      Its primary endpoint was change in HbA1c, a measure of blood sugar control. STEP 1 studied weight loss.</>,
    designs: ["Placebo-controlled", "Head-to-head"],
    arms: ["Semaglutide vs placebo. Both groups received lifestyle support.",
      "Three tirzepatide groups vs one semaglutide group."],
    duration: ["Duration", "68 weeks", "40 weeks"],
    endpoints: ["Percentage change in body weight and the proportion of participants who lost at least 5% of their starting weight.", null],
    limits: ["STEP 1 excluded people with diabetes and did not include tirzepatide.",
      "Participants and investigators knew the assignments. The HbA1c result cannot establish which drug leads to more weight loss in people without diabetes."],
  },
  "dulaglutide-vs-liraglutide": {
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
} as const;

type StudyPair = typeof studyComparisons[keyof typeof studyComparisons];

export function ClinicalStudyComparison({ first, second, pair }: { first: Compound; second: Compound; pair: StudyPair }) {
  const left = profileLayout(first).chart;
  const right = profileLayout(second).chart;
  // Keep study-specific descriptions paired with their checked publications.
  if (left?.pmid !== pair.pmids[0] || right?.pmid !== pair.pmids[1]) return null;

  const trials = [
    { record: first, chart: left, design: pair.designs[0] },
    { record: second, chart: right, design: pair.designs[1] },
  ];
  const rows = [
    ["Comparison", ...pair.arms],
    ["Population", ...trials.map(({ chart }) => (
      <div key={chart.pmid}>
        <span className="mb-1 block font-semibold text-ink">{chart.study.participants.toLocaleString("en-US")} participants</span>
        {chart.study.population}
      </div>
    ))],
    pair.duration,
    ["Primary endpoints", pair.endpoints[0], pair.endpoints[1] ?? right.study.endpoint],
    ["Limitations", ...pair.limits],
  ] as const;

  return (
    <section id="clinical-studies" aria-labelledby="study-comparison-title" className="mt-7 scroll-mt-24">
      <h2 id="study-comparison-title" className="font-serif text-3xl">Clinical trials side by side</h2>
      <p className="mt-2 leading-relaxed text-ink-soft">
        {pair.intro}
      </p>
      <div className="mt-4 rounded-xl border border-rule bg-paper-raised">
        <table aria-labelledby="study-comparison-title" className="w-full table-fixed border-separate border-spacing-0 text-left font-sans text-sm leading-snug text-ink-soft sm:text-base sm:leading-relaxed">
          <thead className="sticky top-[var(--site-header-height,0px)] z-10">
            <tr>
              {trials.map(({ chart, design }) => (
                <th key={chart.pmid} scope="col" className="border-b border-rule bg-paper-raised px-2.5 py-3 align-top first:rounded-tl-xl last:rounded-tr-xl last:border-l sm:px-5 sm:py-4">
                  <span className="block font-serif text-lg font-normal text-ink sm:text-2xl">{chart.trial}</span>
                  <span className="block text-xs font-semibold text-reference sm:text-sm">{design}</span>
                </th>
              ))}
            </tr>
          </thead>
          {rows.map(([label, left, right]) => (
            <tbody key={label}>
              <tr>
                <th scope="rowgroup" colSpan={2} className="bg-nitrogen-wash/60 px-2.5 py-1.5 text-xs font-semibold tracking-wide text-ink sm:px-5 sm:text-sm">{label}</th>
              </tr>
              <tr>
                {[left, right].map((text, index) => (
                  <td key={trials[index].chart.pmid} className="border-rule px-2.5 py-3 align-top last:border-l sm:px-5">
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
    </section>
  );
}
