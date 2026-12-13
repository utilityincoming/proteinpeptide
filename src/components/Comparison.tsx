"use client";

import Link from "next/link";
import { useState } from "react";
import { comparisonHref, useComparison } from "./ComparisonState";
import { InsulinLesson } from "./InsulinLesson";
import { ClaimSource } from "./ClaimSource";
import type { Claim } from "@/lib/compound";
import type { molecularData } from "@/lib/molecular-data";
import { SourceNote } from "./SourceNote";
import { alignSequences, canAlignChains } from "@/lib/sequence-alignment";
import { AlignmentViewer } from "./AlignmentViewer";

export type ComparisonRecord = {
  slug: string;
  name: string;
  market: string;
  category: string;
  status: string;
  molecular: ReturnType<typeof molecularData>;
  claims: Claim[];
  related: { name: string; slug: string; market: string }[];
};

const heading = "font-serif text-lg text-ink";

export function Comparison({ records }: { records: ComparisonRecord[] }) {
  const { selected, ready, toggle } = useComparison();
  const [candidate, setCandidate] = useState("");
  const chosen = selected.map((slug) => records.find((record) => record.slug === slug)!);
  const insulinSource = chosen.find(({ slug }) => slug === "insulin")?.claims.find(({ id }) => id === "insulin-uniprot");
  const lisproSource = chosen.find(({ slug }) => slug === "insulin-lispro")?.claims.find(({ id }) => id === "insulin-lispro-identity");
  const singleChains = chosen.filter(({ molecular }) => molecular.chains.length === 1 && molecular.chains[0].sequence.length <= 30);
  const similarGroups = singleChains.map(({ molecular }) => {
    const minimum = molecular.chains[0].sequence.length;
    return singleChains.filter((record) => {
      const length = record.molecular.chains[0].sequence.length;
      return length >= minimum && minimum >= length * 0.75;
    });
  });
  const comparable = similarGroups.reduce((best, group) => group.length > best.length ? group : best, []);
  const alignment = comparable.length > 1
    ? alignSequences(comparable.map(({ molecular }) => molecular.chains[0].sequence))
    : [];
  const differing = [...(alignment[0] ?? "")].map((residue, index) => alignment.some((row) => row[index] !== residue));

  return (
    <>
      <div className="my-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-sans">
        <form className="flex flex-wrap items-center gap-2" onSubmit={(event) => {
          event.preventDefault();
          if (!candidate || selected.includes(candidate) || selected.length === 4) return;
          toggle(candidate);
          setCandidate("");
        }}>
          <label className="flex flex-wrap items-center gap-2 text-sm font-semibold">
            Add a compound
            <select
              value={selected.includes(candidate) ? "" : candidate}
              disabled={!ready || selected.length === 4}
              onChange={(event) => setCandidate(event.target.value)}
              className="min-h-11 max-w-full rounded-md border border-muted bg-paper-raised px-2 text-ink"
            >
              <option value="" disabled>{selected.length === 4 ? "Comparison full" : "Select a compound"}</option>
              {records.filter(({ slug }) => !selected.includes(slug)).map(({ name, slug }) => (
                <option key={slug} value={slug}>{name}</option>
              ))}
            </select>
          </label>
          <button type="submit" disabled={!ready || !candidate || selected.includes(candidate) || selected.length === 4} className="min-h-11 rounded-md bg-nitrogen-wash px-3 text-sm font-semibold text-nitrogen disabled:text-muted">
            Add
          </button>
        </form>
        <p className="text-sm text-muted">{selected.length} of 4 selected</p>
        {chosen.length === 2 && (
          <Link href={comparisonHref(selected)} className="inline-flex min-h-11 items-center text-sm font-semibold text-nitrogen underline underline-offset-4">
            View pair comparison
          </Link>
        )}
        <Link href="/#record" className="text-sm text-nitrogen underline">Browse catalog</Link>
      </div>
      {insulinSource && lisproSource && <InsulinLesson humanSource={insulinSource} lisproSource={lisproSource} />}
      {chosen.length === 2 && canAlignChains(chosen[0].molecular.chains, chosen[1].molecular.chains) && (
        <div className="mb-6">
          <AlignmentViewer nameA={chosen[0].name} nameB={chosen[1].name} chainsA={chosen[0].molecular.chains} chainsB={chosen[1].molecular.chains} />
        </div>
      )}
      {chosen.length < 2 && <p className="mb-6 font-sans text-muted">Choose at least two compounds to compare.</p>}
      {alignment.length > 0 && (
        <p className="mb-4 font-sans text-sm text-muted">
          Underlined residues differ across the aligned sequences. A dash marks an alignment gap.
        </p>
      )}
      <div className="comparison-grid grid gap-3" style={{ "--comparison-columns": Math.max(2, chosen.length) } as React.CSSProperties}>
        {chosen.map((record) => {
          const { slug, name, market, status, category, molecular, claims, related } = record;
          const aligned = alignment[comparable.indexOf(record)];
          return (
            <article data-research-compound={slug} key={slug} className="comparison-card min-w-0 rounded-xl border border-rule bg-paper-raised">
              <header className="comparison-heading sticky z-10 flex flex-wrap items-center justify-between gap-x-2 rounded-t-xl border-b border-rule bg-paper-raised px-4 py-2 lg:static">
                <h2 className="font-serif text-xl"><Link href={`/compounds/${slug}`} className="hover:text-nitrogen">{name}</Link></h2>
                <button type="button" aria-label={`Remove ${name} from comparison`} onClick={() => toggle(slug)} className="min-h-11 text-sm text-nitrogen underline">Remove</button>
              </header>
              <div className="comparison-fields space-y-5 px-4 py-4">
                <div>
                  <h3 className={heading}>Molecular data and status</h3>
                  <dl className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 font-sans text-sm [&_dd]:break-words [&_dt]:text-muted">
                    <dt>Catalog status</dt><dd>{market}</dd>
                    <dt>Evidence status</dt><dd>{status}</dd>
                    <dt>Category</dt><dd>{category}</dd>
                    <dt>Formula</dt><dd>{molecular.formula ?? "No cited formula"}{molecular.formulaSource && <SourceNote source={molecular.formulaSource} />}</dd>
                    <dt>Molar mass</dt><dd>{molecular.weight === undefined ? "No cited mass" : `${molecular.weight} g/mol`}{molecular.weightSource && <SourceNote source={molecular.weightSource} />}</dd>
                    <dt>Residues</dt><dd>{molecular.count ?? "No cited count"}{molecular.countSource && <SourceNote source={molecular.countSource} label={molecular.countBasis} />}</dd>
                  </dl>
                </div>
                <div>
                  <h3 className={heading}>Sequence</h3>
                  {aligned ? (
                    <p className="mt-2 break-all font-mono text-xs" role="img" aria-label={`Aligned sequence, with differences at columns ${differing.flatMap((diff, index) => diff ? [index + 1] : []).join(", ") || "none"}. ${[...aligned].map((residue) => residue === "-" ? "gap" : residue).join(", ")}`}>
                      {[...aligned].map((residue, index) => (
                        <span key={index} className={differing[index] ? "bg-nitrogen-wash font-bold text-nitrogen underline" : undefined}>{residue}</span>
                      ))}
                    </p>
                  ) : molecular.chains.length ? (
                    molecular.chains.map(({ name, sequence }) => (
                      <p key={name} className="mt-2 break-all font-mono text-xs">{name === "Sequence" ? "" : name + " · "}{sequence}</p>
                    ))
                  ) : !molecular.notation && <p className="mt-1 text-sm text-muted">No cited sequence</p>}
                  {molecular.notation && <p className="mt-2 break-words font-mono text-xs text-muted">{molecular.notation}</p>}
                  {molecular.sequenceSource && <SourceNote source={molecular.sequenceSource} />}
                </div>
                <div>
                  <h3 className={heading}>Selected cited entries</h3>
                  {claims.length ? <ul className="mt-2 space-y-3">
                    {claims.map((claim) => (
                      <li key={claim.id} className="space-y-1 border-t border-rule pt-2 text-sm">

                        {claim.placeholder && <p className="font-sans text-stub">Placeholder citation</p>}
                        <p>{claim.text}</p>
                        <ClaimSource claim={claim} />
                        <Link href={`/compounds/${slug}#claim-${claim.id}`} className="font-sans text-nitrogen underline">Open catalog claim</Link>
                      </li>
                    ))}
                  </ul> : <p className="mt-1 text-sm text-muted">No cited claims</p>}
                </div>
                <div>
                  <h3 className={heading}>Nearby catalog records</h3>
                  {related.length ? <ul className="mt-1 space-y-1 font-sans text-sm">
                    {related.map((item) => (
                      <li key={item.slug}><Link href={`/compounds/${item.slug}`} className="text-nitrogen underline">{item.name}</Link> · {item.market}</li>
                    ))}
                  </ul> : <p className="mt-1 text-sm text-muted">None listed</p>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
