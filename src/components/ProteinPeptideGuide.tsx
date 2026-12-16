import Link from "next/link";
import { PeptideBackbone } from "@/components/HomeFigures";
import { InsulinFigure } from "@/components/InsulinFigure";

import { MonographLink } from "./MonographLink";

export function ResidueComparison() {
  return (
    <figure className="mt-5 space-y-3">
      <figcaption className="text-sm font-semibold text-ink">Two examples, by amino acid count</figcaption>
      <div>
        <div className="flex justify-between gap-3 text-sm">
          <MonographLink slug="oxytocin" fragment="#molecular-figure">Oxytocin</MonographLink>
          <span>9 residues</span>
        </div>
        <div aria-hidden className="mt-1 h-2 rounded-full bg-rule">
          <div className="h-full rounded-full bg-nitrogen" style={{ width: `${(9 / 51) * 100}%` }} />
        </div>
        <p className="oldstyle-nums proportional-nums mt-1 text-xs text-muted">Reference · Pitocin label · 2026-05-06</p>
      </div>
      <div>
        <div className="flex justify-between gap-3 text-sm">
          <MonographLink slug="insulin" fragment="#molecular-figure">Human insulin</MonographLink>
          <span>51 residues (21 + 30)</span>
        </div>
        <div aria-hidden className="mt-1 flex h-2 gap-0.5 overflow-hidden rounded-full">
          <div className="bg-nitrogen" style={{ flex: 21 }} />
          <div className="bg-reference" style={{ flex: 30 }} />
        </div>
        <p className="oldstyle-nums proportional-nums mt-1 text-xs text-muted">Reference · UniProtKB P01308 · Registry lookup 2026-11-20</p>
      </div>
    </figure>
  );
}

export function ProteinPeptideGuide() {
  return (
    <section id="basics" tabIndex={-1} aria-labelledby="basics-title" className="scroll-mt-24 border-b border-rule bg-paper-raised">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <h2 id="basics-title" className="font-serif text-3xl text-ink sm:text-4xl">
          How proteins and peptides fit together
        </h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <article className="rounded-xl border border-rule bg-paper p-5 sm:p-6">
            <h3 className="font-serif text-2xl text-ink">Is a peptide a protein?</h3>
            <p className="oldstyle-nums proportional-nums mt-3 text-base leading-relaxed text-ink-soft">
              Both are made of amino acids. Peptides usually have shorter chains.
              Proteins generally have longer chains, and can contain several
              chains that fold and assemble into a working structure.
              Different fields draw the line at different lengths.
            </p>
            <ResidueComparison />
            <p className="oldstyle-nums proportional-nums mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              <a href="https://imb.uq.edu.au/article/2017/11/explainer-peptides-vs-proteins-whats-difference" className="text-nitrogen underline underline-offset-4">Reference · University of Queensland explainer</a> · Source date unavailable
              <a href="https://pdb101.rcsb.org/global-health/diabetes-mellitus/drugs/insulin/insulin" className="text-nitrogen underline underline-offset-4">RCSB PDB insulin reference</a>
              <a data-primary-source="" data-research-compound="oxytocin" href="https://pubchem.ncbi.nlm.nih.gov/compound/439302" className="text-nitrogen underline underline-offset-4">PubChem oxytocin record</a>
            </p>
          </article>

          <div className="space-y-4">
            <article className="rounded-xl border border-rule p-5 sm:p-6">
              <h3 className="font-serif text-2xl text-ink">What is a peptide bond?</h3>
              <p className="oldstyle-nums proportional-nums mt-3 text-base leading-relaxed text-ink-soft">
                It joins the carbonyl carbon of one amino acid to the nitrogen
                of the next. Once an amino acid is part of the chain, it’s
                called a residue.
              </p>
              <a href="#tripeptide" className="mt-3 inline-block text-sm font-semibold text-nitrogen underline underline-offset-4">
                See the two blue bonds in the tripeptide diagram
              </a>
            </article>
            <article className="rounded-xl border border-rule p-5 sm:p-6">
              <h3 className="font-serif text-2xl text-ink">What does a sequence tell you?</h3>
              <p className="oldstyle-nums proportional-nums mt-3 text-base leading-relaxed text-ink-soft">
                A sequence gives the order of residues along a chain. A
                structure shows how that chain is arranged in three dimensions.
                The shape helps explain what the molecule does.
              </p>
              <a href="https://www.ncbi.nlm.nih.gov/books/NBK26830/" className="mt-3 inline-block text-sm text-nitrogen underline underline-offset-4">
                Molecular Biology of the Cell on protein structure
              </a>
            </article>
          </div>
        </div>
        <div className="mx-auto mt-6 max-w-xl"><PeptideBackbone /></div>
        <InsulinFigure />
        <Link href="/glossary" className="mt-5 inline-flex min-h-11 items-center text-base font-semibold text-nitrogen underline underline-offset-4">
          Explore the illustrated glossary
        </Link>
      </div>
    </section>
  );
}
