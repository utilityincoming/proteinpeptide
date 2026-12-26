import type { Compound } from "@/lib/compound";
import { summarySections, type CompoundSummary as Summary } from "@/lib/compound-summaries";

export function CompoundSummary({ compound, summary }: { compound: Compound; summary: Summary }) {
  return (
    // Existing links to the former opening paragraph land here.
    <section id="compound-opening" aria-labelledby="compound-summary-title" className="mb-6 scroll-mt-36 rounded-xl border border-rule bg-paper-raised p-4 sm:p-6">
      <h2 id="compound-summary-title" className="font-serif text-2xl leading-tight sm:text-3xl">{compound.name} at a glance</h2>
      <dl className="mt-3 divide-y divide-rule leading-relaxed">
        {summarySections.map(([key, label]) => (
          <div key={key} className="py-3 last:pb-0 sm:grid sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4">
            <dt className="font-semibold text-ink">{label}</dt>
            <dd className="max-w-prose space-y-2 text-ink-soft">
              {summary[key].map(sentence => (
                <p key={sentence.text}>
                  {sentence.text}{" "}
                  {"cites" in sentence && sentence.cites.map(([id, source]) => (
                    <span key={id}><a href={`#claim-${id}`} className="text-sm whitespace-nowrap text-nitrogen underline underline-offset-4">{source}</a>{" "}</span>
                  ))}
                </p>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
