import type { Metadata } from "next";
import { EVIDENCE_TIERS, MARKET_META, TIER_META } from "@/lib/compound";

export const metadata: Metadata = {
  title: "How a claim is filed",
  description:
    "A sentence enters Protein Peptide only with a named source, a provenance tier, and the date of that source. The catalog label is not a tier.",
};

export default function MethodPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <p className="font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-muted uppercase">
        Method
      </p>
      <h1 className="mt-2 font-serif text-4xl leading-tight text-ink">
        How a claim is filed
      </h1>
      <p className="mt-6 text-[1.075rem] leading-relaxed text-ink-soft">
        Protein Peptide is a record of sentences, not a ranking of molecules. A
        protein and a peptide use the same rule. A page becomes a monograph
        when at least one claim names its source. Until then it is a stub, and
        nothing on it is offered as established.
      </p>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ink">What a sentence must carry</h2>
        <ul className="mt-3 space-y-2 text-[1.05rem] leading-relaxed text-ink-soft">
          <li>The sentence itself, narrow enough to check against one document.</li>
          <li>
            A provenance tier, using the names in{" "}
            <a
              href="https://americanpeptide.org/standards/evidence-tier/0.1.1"
              className="underline decoration-rule underline-offset-2 hover:decoration-ink"
            >
              Evidence Tier Schema 0.1.1
            </a>
            .
          </li>
          <li>The date of the source, kept separate from the tier.</li>
          <li>A named source. An empty source does not count.</li>
        </ul>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-ink-soft">
          An older clinical record stays above a newer community report. Within
          a tier, claims are listed from older source to newer. A placeholder
          citation is labeled as one. It is on the page so the shape can be
          reviewed. It is not a verified quotation.
        </p>
      </section>

      <section id="evidence-tiers" aria-labelledby="evidence-tiers-title" className="mt-10 scroll-mt-24">
        <h2 id="evidence-tiers-title" className="font-serif text-2xl text-ink">Evidence tiers</h2>
        <p className="mt-2 font-sans text-sm text-muted">Strongest provenance first.</p>
        <ol className="mt-4 space-y-4">
          {EVIDENCE_TIERS.map((tier) => (
            <li key={tier} className="border-b border-rule pb-3">
              <p className="font-sans text-xs font-semibold tracking-[0.12em] text-ink uppercase">
                {TIER_META[tier].short} · {TIER_META[tier].label}
              </p>
              <p className="mt-1 text-ink-soft">{TIER_META[tier].meaning}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ink">What the row label is</h2>
        <p className="mt-3 text-[1.05rem] leading-relaxed text-ink-soft">
          The catalog is filed in three parts: proteins, peptides prescribed in
          the United States, then research-use-only names. Each row also has a
          filing label. That label places the row. It does not move a sentence
          up or down the scale.
        </p>
        <ul className="mt-4 space-y-2 font-sans text-sm text-ink-soft">
          {Object.values(MARKET_META).map((meta) => (
            <li key={meta.id}>{meta.label}</li>
          ))}
        </ul>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-ink-soft">
          A research-use-only product is not a weaker version of the approved
          protein beside it. They do not share a page. This record describes
          what a source says. It does not set a dose or give medical advice.
        </p>
      </section>
    </article>
  );
}
