import Link from "next/link";
import { AxesFigure, KindMark, PeptideBackbone, TierScale } from "@/components/HomeFigures";
import { RecordIndex } from "@/components/RecordIndex";
import { compounds } from "@/lib/catalog";

export default function HomePage() {
  const total = compounds.length;

  return (
    <div>
      {/* Hero: the nitrogen peptide complex */}
      <section className="relative overflow-hidden border-b border-rule bg-paper-raised">
        <div
          aria-hidden
          className="lattice pointer-events-none absolute inset-0 opacity-[0.07]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, var(--nitrogen-wash), transparent)",
          }}
        />
        <div className="relative mx-auto grid w-full max-w-5xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-nitrogen/30 bg-nitrogen-wash px-3 py-1 font-sans text-[0.68rem] font-semibold tracking-[0.16em] text-nitrogen uppercase">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-nitrogen" />
              Evidence-tiered reference
            </p>
            <h1 className="mt-5 font-serif text-[2.7rem] leading-[1.03] text-ink sm:text-[3.4rem]">
              The same alphabet,
              <br className="hidden sm:block" /> read with{" "}
              <span className="text-nitrogen">sources</span>.
            </h1>
            <p className="mt-6 text-[1.1rem] leading-relaxed text-ink-soft">
              A protein is a long chain of amino acids that a living cell folds
              into a working shape. A peptide is a shorter chain of the very
              same amino acids, often built on purpose in a lab. They are kin,
              not parent and fragment — so this reference files them side by
              side, under one rule: every sentence is kept with the source it
              came from.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 font-sans">
              <a
                href="#record"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-nitrogen"
              >
                Open the record
                <span aria-hidden>↓</span>
              </a>
              <p className="text-sm text-muted">
                <span className="font-semibold text-ink">{total}</span>{" "}
                compounds ·{" "}
                <span className="font-semibold text-ink">6</span> provenance
                tiers
              </p>
            </div>
          </div>

          <figure className="rounded-xl border border-rule bg-paper/60 p-5 shadow-sm backdrop-blur-sm sm:p-7">
            <PeptideBackbone />
            <figcaption className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-nitrogen" />
                Nitrogen
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full border" style={{ borderColor: "var(--carbon)" }} />
                Carbon
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: "var(--reference)" }} />
                Carbonyl oxygen
              </span>
              <span className="ml-auto tracking-[0.12em] uppercase">
                Amide bond in blue
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-b border-rule">
        <div className="mx-auto grid w-full max-w-5xl gap-10 px-5 py-14 sm:px-8 sm:grid-cols-3 sm:gap-0">
          <div className="sm:pr-8">
            <p className="font-serif text-3xl leading-none text-nitrogen/80">01</p>
            <p className="mt-4 font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-nitrogen uppercase">
              Protein
            </p>
            <p className="mt-2 font-serif text-2xl leading-snug text-ink">
              A chain a body folds.
            </p>
            <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
              Insulin, growth hormone, and erythropoietin are built by living
              cells — tens to hundreds of residues long — and folded into shape.
              Medicine first met them as substances drawn from tissue, long
              before anyone could read the sequence.
            </p>
          </div>
          <div className="border-rule sm:border-l sm:px-8">
            <p className="font-serif text-3xl leading-none text-nitrogen/80">02</p>
            <p className="mt-4 font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-nitrogen uppercase">
              Peptide
            </p>
            <p className="mt-2 font-serif text-2xl leading-snug text-ink">
              A chain a chemist builds.
            </p>
            <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
              A peptide is a shorter run of the same amino acids, assembled one
              residue at a time. When that short chain is the whole molecule —
              oxytocin, semaglutide — the peptide is itself the drug, not a
              piece broken off the protein beside it.
            </p>
          </div>
          <div className="border-rule sm:border-l sm:pl-8">
            <p className="font-serif text-3xl leading-none text-nitrogen/80">03</p>
            <p className="mt-4 font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-nitrogen uppercase">
              The discovery
            </p>
            <p className="mt-2 font-serif text-2xl leading-snug text-ink">
              How one became the other.
            </p>
            <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
              Across four Nobel prizes, a protein pulled from an animal became a
              sequence that could be read, then a chain that could be made by
              hand.{" "}
              <Link href="/story" className="text-ink underline decoration-rule underline-offset-2 hover:decoration-nitrogen">
                Read the story
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
          <aside className="border-b border-rule pb-8 lg:border-b-0 lg:pb-0">
            <div className="lg:sticky lg:top-6">
              <TierScale />
            </div>
          </aside>

          <div>
            <AxesFigure />
            <p className="mt-4 font-sans text-sm leading-relaxed text-muted">
              A stub has no cited claim. A placeholder citation has not been
              checked against the document. Neither is offered as established.
            </p>

            <div id="record" className="mt-12 scroll-mt-24 space-y-14">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-serif text-3xl text-ink">The record</h2>
                <p className="flex items-center gap-4 font-sans text-xs tracking-[0.12em] text-muted uppercase">
                  <span className="inline-flex items-center gap-1.5">
                    <KindMark kind="protein" /> Protein
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <KindMark kind="peptide" /> Peptide
                  </span>
                </p>
              </div>
              <RecordIndex />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
