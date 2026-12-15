import Link from "next/link";
import type { Compound } from "@/lib/compound";
import { profileLayout } from "@/lib/profile-layout";

export function ClinicalStudyComparison({ first, second }: { first: Compound; second: Compound }) {
  const step = profileLayout(first).chart;
  const surpass = profileLayout(second).chart;
  // These study-specific descriptions must stay paired with their checked publications.
  if (step?.pmid !== "33567185" || surpass?.pmid !== "34170647") return null;

  const trials = [
    { record: first, chart: step, design: "Placebo-controlled" },
    { record: second, chart: surpass, design: "Head-to-head" },
  ];
  const rows = [
    ["Comparison", "Semaglutide vs placebo. Both groups received lifestyle support.",
      "Three tirzepatide groups vs one semaglutide group."],
    ["Population", ...trials.map(({ chart }) => (
      <div key={chart.pmid}>
        <span className="mb-1 block font-semibold text-ink">{chart.study.participants.toLocaleString("en-US")} participants</span>
        {chart.study.population}
      </div>
    ))],
    ["Duration", "68 weeks", "40 weeks"],
    ["Primary endpoints", "Percentage change in body weight and the proportion of participants who lost at least 5% of their starting weight.",
      surpass.study.endpoint],
    ["Limitations", "STEP 1 excluded people with diabetes and did not include tirzepatide.",
      "Participants and investigators knew the assignments. The HbA1c result cannot establish which drug leads to more weight loss in people without diabetes."],
  ] as const;

  return (
    <section id="clinical-studies" aria-labelledby="study-comparison-title" className="mt-7 scroll-mt-24">
      <h2 id="study-comparison-title" className="font-serif text-3xl">Clinical trials side by side</h2>
      <p className="mt-2 leading-relaxed text-ink-soft">
        Of these two trials, only <strong>SURPASS-2</strong> directly compared the drugs.
        Its primary endpoint was change in HbA1c, a measure of blood sugar control. STEP 1 studied weight loss.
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
