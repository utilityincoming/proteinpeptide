import Image from "next/image";
import Link from "next/link";
import { AxesFigure, PeptideBackbone, TierScale } from "@/components/HomeFigures";
import { ProteinPeptideGuide } from "@/components/ProteinPeptideGuide";
import { RecordIndex } from "@/components/RecordIndex";
import { compounds } from "@/lib/catalog";
import { EVIDENCE_TIERS } from "@/lib/compound";

export default function HomePage() {
  return (
    <div>
      <section className="home-hero border-b border-rule">
        <div className="mx-auto grid w-full max-w-5xl gap-10 px-5 py-12 sm:px-8 sm:py-18 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
          <div className="max-w-xl">
            <h1 className="font-serif text-[2.7rem] leading-[1.03] text-ink sm:text-[3.4rem]">
              Proteins and peptides, <span className="text-nitrogen">explained</span>
            </h1>
            <p className="mt-6 text-[1.1rem] leading-relaxed text-ink-soft">
              Start with the amino acid chain and see what changes as chains
              get longer and fold. Then look up individual compounds and read
              the sources behind each claim.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 font-sans">
              <a
                href="#record"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-nitrogen"
              >
                Browse compounds
              </a>
              <a href="#basics" className="text-sm font-semibold text-nitrogen underline underline-offset-4">
                Learn the basics
              </a>
              <p className="basis-full text-sm text-muted">
                <span className="font-semibold text-ink">{compounds.length}</span>{" "}
                compounds ·{" "}
                <span className="font-semibold text-ink">{EVIDENCE_TIERS.length}</span> provenance
                tiers
              </p>
            </div>
          </div>

          <PeptideBackbone />
        </div>
      </section>

      <ProteinPeptideGuide />

      <div className="mx-auto grid w-full max-w-5xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <section id="record" aria-labelledby="record-title" className="min-w-0 scroll-mt-24">
          <h2 id="record-title" className="mb-4 font-serif text-3xl text-ink">Compound catalog</h2>
          <RecordIndex />
        </section>

        <aside aria-label="Catalog reading guides" className="min-w-0 space-y-6">
          <section className="rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
            <h2 className="font-serif text-xl text-ink">How to read a record</h2>
            <p className="mt-2 font-sans text-base leading-relaxed text-muted">
              The evidence tier describes the type of source behind a claim. The
              source date tells you when it was published.
            </p>
            <Link href="/method" className="mt-3 inline-block font-sans text-sm font-semibold text-nitrogen underline underline-offset-4">
              Read the evidence method
            </Link>
          </section>
          <AxesFigure />
          <TierScale />
          <Link href="/story" className="group block overflow-hidden rounded-xl border border-rule bg-paper-raised hover:border-nitrogen">
            <Image
              src="/story/lab-bench.webp"
              width={1536}
              height={1024}
              alt=""
              sizes="(min-width: 1024px) 272px, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
              className="aspect-video w-full object-cover"
            />
            <div className="p-4">
              <h2 className="font-serif text-xl text-ink group-hover:text-nitrogen">From insulin discovery to peptide synthesis</h2>
            </div>
          </Link>
        </aside>
      </div>
    </div>
  );
}
