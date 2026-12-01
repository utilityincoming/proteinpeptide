import { MonographLink } from "./MonographLink";
import Image from "next/image";
import Link from "next/link";

import { INSULIN_CHAINS, insulinSequenceSource } from "@/lib/molecular-data";
import { evidenceDate } from "@/lib/evidence-copy";

export function InsulinFigure({ inRecord = false }: { inRecord?: boolean }) {
  return (
    <figure id="molecular-figure" tabIndex={-1} className="mt-6 scroll-mt-24 overflow-hidden rounded-xl border border-rule bg-paper">
      <figcaption className="px-5 pt-5 sm:px-6">
        <p className="font-serif text-2xl text-ink">Human insulin from sequence to structure</p>
        <p className="mt-2 max-w-2xl font-sans text-base text-ink-soft">
          Mature human insulin has two chains. Each letter stands for one residue.
          The structure shows chain A in blue and chain B in green.
        </p>
      </figcaption>
      <div className="grid items-start gap-3 p-5 sm:p-6 lg:grid-cols-2">
        <div className="space-y-3">
          <p className="font-sans text-base font-semibold text-ink">Sequence</p>
          {INSULIN_CHAINS.map(({ name, sequence }, index) => (
            <div key={name} className={`rounded-lg px-3 py-3 ${index === 0 ? "bg-nitrogen-wash text-nitrogen" : "bg-reference/10 text-reference"}`}>
              <p className="font-sans text-sm font-semibold">{name} · {sequence.length} residues</p>
              <p aria-hidden className="mt-1 font-mono text-sm leading-relaxed break-all">{sequence}</p>
              <p className="sr-only">Residues in sequence order: {Array.from(sequence).join(", ")}.</p>
            </div>
          ))}
          <p className="font-sans text-sm text-muted">Two disulfide bonds link the chains.</p>
          <p className="font-sans text-sm text-muted">Reference sequence · <a data-primary-source="" data-research-compound="insulin" href="https://rest.uniprot.org/uniprotkb/P01308.tsv?fields=accession,sequence,ft_peptide" className="text-nitrogen underline">UniProtKB P01308</a> · Registry lookup 2026-11-20.</p>
        </div>
        <div className="rounded-lg bg-paper-raised p-3">
          <p className="font-sans text-base font-semibold text-ink">Crystal structure</p>
          <Image
            src="/figures/insulin-3i40.png"
            width={840}
            height={490}
            sizes={`(min-width: 1024px) ${inRecord ? 296 : 385}px, (min-width: 768px) ${inRecord ? "630px" : "calc(100vw - 138px)"}, (min-width: 640px) calc(100vw - 140px), calc(100vw - 106px)`}
            loading={inRecord ? "eager" : "lazy"}
            alt="Projected backbone traces from PDB 3I40, with chain A in blue and chain B in green."
            className="h-auto w-full rounded-md bg-figure-paper"
          />
        </div>
      </div>
      <p className="border-t border-rule px-5 py-3 font-sans text-sm leading-relaxed text-ink-soft sm:px-6">
        Reference structure from X-ray diffraction data. The 3I40 specimen records alanine at B30, where the mature human reference sequence has threonine.{" "}
        <a data-primary-source="" data-research-compound="insulin" href={insulinSequenceSource.url} className="text-nitrogen underline underline-offset-4">{insulinSequenceSource.source}</a> · {evidenceDate(insulinSequenceSource)}.
        {" "}
        {inRecord ? (
          <Link href="/basics" className="text-nitrogen underline underline-offset-4">Compare insulin and oxytocin</Link>
        ) : (
          <MonographLink slug="insulin" fragment="#molecular-figure">Read the insulin record</MonographLink>
        )}.
      </p>
    </figure>
  );
}
