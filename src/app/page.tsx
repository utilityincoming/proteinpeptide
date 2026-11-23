import Link from "next/link";
import { AxesFigure, KindMark, PeptideBackbone, TierScale } from "@/components/HomeFigures";
import { RecordIndex } from "@/components/RecordIndex";
import { compounds } from "@/lib/catalog";

export default function HomePage() {
  const total = compounds.length;

  return (
    <div>
      <section className="home-hero border-b border-rule">
        <div className="mx-auto grid w-full max-w-5xl gap-10 px-5 py-12 sm:px-8 sm:py-18 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
          <div className="max-w-xl">
            <h1 className="font-serif text-[2.7rem] leading-[1.03] text-ink sm:text-[3.4rem]">
              A reference for <span className="text-nitrogen">proteins and peptides</span>
            </h1>
            <p className="mt-6 text-[1.1rem] leading-relaxed text-ink-soft">
              Look up a compound and see what its sources say about it.
              Each claim carries the type of evidence behind it and the date
              of its source.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 font-sans">
              <a
                href="#record"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-nitrogen"
              >
                Open the record
              </a>
              <p className="text-sm text-muted">
                <span className="font-semibold text-ink">{total}</span>{" "}
                compounds ·{" "}
                <span className="font-semibold text-ink">6</span> provenance
                tiers
              </p>
            </div>
          </div>

          <PeptideBackbone />
        </div>
      </section>

      <section className="border-b border-rule">
        <div className="mx-auto grid w-full max-w-5xl gap-10 px-5 py-14 sm:px-8 sm:grid-cols-3 sm:gap-0">
          <div className="sm:pr-8">
            <p className="font-sans text-sm font-semibold tracking-[0.12em] text-nitrogen uppercase">
              Protein
            </p>
            <p className="mt-2 font-serif text-2xl leading-snug text-ink">
              From sequence to structure
            </p>
            <p className="mt-3 font-sans text-base leading-relaxed text-muted">
              A protein contains one or more amino acid chains. The chains can
              fold into shapes that help them do their jobs. Insulin, growth
              hormone, and erythropoietin are examples.
            </p>
          </div>
          <div className="border-rule sm:border-l sm:px-8">
            <p className="font-sans text-sm font-semibold tracking-[0.12em] text-nitrogen uppercase">
              Peptide
            </p>
            <p className="mt-2 font-serif text-2xl leading-snug text-ink">
              Short amino acid chains
            </p>
            <p className="mt-3 font-sans text-base leading-relaxed text-muted">
              Peptides generally have fewer amino acids than proteins. They
              occur naturally, as oxytocin does, and can also be developed as
              medicines, like semaglutide.
            </p>
          </div>
          <div className="border-rule sm:border-l sm:pl-8">
            <p className="font-sans text-sm font-semibold tracking-[0.12em] text-nitrogen uppercase">
              History
            </p>
            <p className="mt-2 font-serif text-2xl leading-snug text-ink">
              Discovering, reading, and building chains
            </p>
            <p className="mt-3 font-sans text-base leading-relaxed text-muted">
              Follow the teams and techniques behind insulin discovery, protein
              sequencing, and peptide synthesis.
            </p>
            <p className="mt-3 font-sans text-base">
              <Link href="/story" className="text-ink underline decoration-rule underline-offset-2 hover:decoration-nitrogen">
                Read the story
              </Link>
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
              A stub is an entry awaiting its first sourced claim. A
              placeholder citation is marked for verification against the source.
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
