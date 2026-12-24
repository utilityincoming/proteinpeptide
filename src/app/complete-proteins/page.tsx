import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { AtwaterCalculator } from "@/components/article/AtwaterCalculator";
import { ProteinQualityExplorer } from "@/components/article/ProteinQualityExplorer";
import { PrimerNav } from "@/app/basics/PrimerNav";
import { contentDates } from "@/lib/content-dates";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";

export const metadata = pageMetadata(
  "Complete proteins, macro math, and peptides",
  "An editorial primer on Atwater kilocalories, indispensable amino acids, PDCAAS and DIAAS, and food-science work beyond bulk macros.",
  "/complete-proteins",
);

const FRONTIER_CARDS = [
  {
    kicker: "01",
    title: "Precision fermentation and bio-identical proteins",
    body: "Microbes can be programmed to secrete a named milk or egg protein without the animal. The amino acid sequence can match the reference protein. Glycosylation, residual host proteins, and process impurities still have to be measured. Sequence identity is a starting claim, not a finished quality file.",
  },
  {
    kicker: "02",
    title: "Peptides as signals, not just fuel",
    body: "Hydrolysis cuts a protein into shorter chains. Chain length, sequence, and the food matrix change what survives digestion. Some food-derived peptides are studied as signals for satiety pathways or gut-barrier markers. Those findings sit beside the grams of nitrogen a label reports.",
  },
  {
    kicker: "03",
    title: "Matrix engineering and processing physics",
    body: "Heat, shear, and moisture rewrite a protein’s usable chemistry. Maillard reactions can bind lysine and lower reactive lysine. Extrusion changes texture and digestibility. Microencapsulation can protect a sensitive ingredient or hide bitterness. Processing is part of the protein, not a footnote after the amino acid table.",
  },
  {
    kicker: "04",
    title: "Computational protein and formulation design",
    body: "Formulators now screen sequences and process windows for solubility, gelation, emulsification, and bitterness before a pilot batch. Models narrow the search. Wet measurements still decide whether a powder dissolves, a gel sets, or a hydrolysate tastes acceptable in the finished food.",
  },
];

const GUARDRAILS = [
  {
    title: "Separate fuel from function",
    body: "Kilocalories describe metabolizable energy. Amino acid pattern, digestibility, and peptide signaling describe other jobs. One number cannot stand in for the others.",
  },
  {
    title: "Show the limiting factor",
    body: "A protein score is only as useful as the residue that sets it. Name the limiting amino acid, the digestibility method, and whether the score was truncated.",
  },
  {
    title: "Respect regulatory boundaries",
    body: "Label factors, protein-quality claims, and novel-protein approvals follow jurisdiction-specific rules. This page explains the science. It does not authorize a claim or a product.",
  },
];

const updated = contentDates[metadata.openGraph.url];

export default function CompleteProteinsPage() {
  return (
    <article className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <EditorialJsonLd
        metadata={metadata}
        type="WebPage"
        parent={{ name: "Learn", path: "/basics" }}
      />
      <p className="text-[0.7rem] font-semibold tracking-[0.18em] text-reference uppercase">
        Food and nutrition 101 to modern bioscience
      </p>
      <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-ink sm:text-5xl">
        Complete Proteins, Macro Math, and the New Peptide Frontier
      </h1>
      <p className="mt-3 text-sm text-muted">
        Last updated <time dateTime={updated}>{updated}</time>
      </p>
      <p className="mt-6 max-w-3xl text-[1.075rem] leading-relaxed text-ink-soft">
        A nutrition label reduces a food to kilocalories and grams. Those figures still matter. They do not say which amino acids arrived, or how much of each residue was absorbed by the end of the small intestine. They also omit shorter peptides that can act as signals rather than bulk fuel. Modern food science reads the same plate through amino acid profiles, ileal digestibility as DIAAS, and bioactive peptides.
      </p>
      <PrimerNav
        links={[
          { id: "macro-math", label: "Macro math" },
          { id: "amino-acids", label: "Amino acids" },
          { id: "beyond-macros", label: "Beyond bulk macros" },
          { id: "guardrails", label: "Guardrails" },
        ]}
      />

      <section id="macro-math" tabIndex={-1} className="mt-10 scroll-mt-28">
        <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-reference uppercase">
          Interactive
        </p>
        <h2 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">Kilocalories per gram</h2>
        <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-ink-soft">
          The general Atwater factors remain the working language of labels: 4 kcal/g for protein, 4 for carbohydrate, 9 for fat, and 7 for alcohol. Fiber and polyols need their own factors, because neither behaves like starch. Move the grams and the factors. The readout updates the energy total and the calorie share of each input.
        </p>
        <div className="mt-8">
          <AtwaterCalculator />
        </div>
      </section>

      <section id="amino-acids" tabIndex={-1} className="mt-12 scroll-mt-28">
        <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-reference uppercase">
          Protein quality
        </p>
        <h2 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
          Complete protein and the amino acid explorer
        </h2>
        <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-ink-soft">
          A complete protein supplies the indispensable amino acids in a pattern that can meet human requirements after digestibility is taken into account. The useful questions are which residue is limiting, where digestibility was measured, and whether the score was capped.
        </p>
        <div className="mt-8">
          <ProteinQualityExplorer />
        </div>
      </section>

      <section id="beyond-macros" tabIndex={-1} className="mt-12 scroll-mt-28">
        <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-reference uppercase">
          Modern bioscience and food science
        </p>
        <h2 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">Beyond bulk macros</h2>
        <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-ink-soft">
          Once grams and scores are on the table, four lines of work decide what a protein ingredient actually does in a food.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {FRONTIER_CARDS.map((card) => (
            <section key={card.kicker} className="rounded-xl border border-rule bg-paper-raised p-5">
              <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-reference uppercase">
                {card.kicker}
              </p>
              <h3 className="mt-2 font-serif text-2xl leading-snug text-ink">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{card.body}</p>
            </section>
          ))}
        </div>
      </section>

      <section id="guardrails" tabIndex={-1} className="mt-12 scroll-mt-28">
        <div className="rounded-xl border border-ink bg-paper-raised px-5 py-6 sm:px-7">
          <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-reference uppercase">
            Publication standards
          </p>
          <h2 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">Editorial guardrails</h2>
          <ol className="mt-6 grid gap-5 sm:grid-cols-3">
            {GUARDRAILS.map((item, index) => (
              <li key={item.title}>
                <p className="text-xs tracking-[0.14em] text-muted uppercase">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-1 font-serif text-xl text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
          This article is a methods primer. It does not set a protein target, diagnose a deficiency, or recommend a product. Label rules differ by country. Protein-quality claims follow the rulebook of the market where the food is sold.
        </p>
        <p className="mt-6">
          <Link href="/basics" className="inline-flex min-h-11 items-center text-nitrogen underline underline-offset-4">
            Return to protein and peptide basics
          </Link>
        </p>
      </section>
    </article>
  );
}
