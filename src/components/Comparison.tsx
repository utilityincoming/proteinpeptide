"use client";

import { Cited, EmptyMark } from "@/components/Cited";
import Link from "next/link";
import { useEffect, useState } from "react";
import { comparisonHref, useComparison } from "./ComparisonState";
import { InsulinLesson } from "./InsulinLesson";
import { ClaimSource } from "./ClaimSource";
import type { Claim } from "@/lib/compound";
import type { molecularData } from "@/lib/molecular-data";
import { SourceNote } from "./SourceNote";
import { AlignmentViewer } from "./AlignmentViewer";
import { ComparisonTable } from "./ComparisonTable";
import { EvidenceExport } from "./EvidenceExport";
import type { ComparisonProfile } from "@/lib/comparison-rows";

export type ComparisonRecord = {
  slug: string;
  name: string;
  market: string;
  category: string;
  status: string;
  molecular: ReturnType<typeof molecularData>;
  profile: ComparisonProfile;
  claims: Claim[];
  related: { name: string; slug: string; market: string }[];
};

const heading = "font-serif text-lg text-ink";

type Option = Pick<ComparisonRecord, "slug" | "name">;

type Details = Record<string, ComparisonRecord | null>;

function LoadingRecord({ slug, save }: {
  slug: string;
  save: React.Dispatch<React.SetStateAction<Details>>;
}) {
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/comparison-data/" + encodeURIComponent(slug), { signal: controller.signal });
        if (!response.ok) throw new Error("Comparison unavailable");
        const record: ComparisonRecord = await response.json();
        if (record.slug !== slug) throw new Error("Unexpected comparison record");
        if (!controller.signal.aborted) save(previous => ({ ...previous, [slug]: record }));
      } catch {
        if (!controller.signal.aborted) save(previous => ({ ...previous, [slug]: null }));
      }
    }
    void load();
    return () => controller.abort();
  }, [slug, save]);

  return <p role="status">Loading record…</p>;
}

export function Comparison({ records }: { records: Option[] }) {
  const { selected, ready, toggle } = useComparison();
  const [candidate, setCandidate] = useState("");
  const [details, setDetails] = useState<Details>({});

  const chosen = selected.flatMap(slug => details[slug] ?? []);
  const insulinSource = chosen.find(({ slug }) => slug === "insulin")?.claims.find(({ id }) => id === "insulin-uniprot");
  const lisproSource = chosen.find(({ slug }) => slug === "insulin-lispro")?.claims.find(({ id }) => id === "insulin-lispro-identity");
  const withSequence = chosen.filter(({ molecular }) => molecular.chains.length > 0);
  const withoutSequence = chosen.filter(({ molecular }) => molecular.chains.length === 0);

  return (
    <>
      <div className="my-6 flex flex-wrap items-center gap-x-5 gap-y-2">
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
        {selected.length === 2 && (
          <Link href={comparisonHref(selected)} className="inline-flex min-h-11 items-center text-sm font-semibold text-nitrogen underline underline-offset-4">
            View pair comparison
          </Link>
        )}
        <Link href="/#record" className="text-sm text-nitrogen underline">Browse catalog</Link>
      </div>
      {insulinSource && lisproSource && <InsulinLesson humanSource={insulinSource} lisproSource={lisproSource} />}
      {chosen.length >= 2 && <div className="mb-6"><ComparisonTable profiles={chosen.map(({ profile }) => profile)} /></div>}
      {withSequence.length >= 2 && (
        <div className="mb-6">
          <AlignmentViewer tracks={withSequence.map(({ name, molecular }) => ({ name, chains: molecular.chains }))} />
          {withoutSequence.length > 0 && (
            <p className="mt-2 text-sm text-muted">
              Not aligned (no cited standard-residue sequence): {withoutSequence.map(({ name }) => name).join(", ")}.
            </p>
          )}
        </div>
      )}
      {selected.length < 2 && <p className="mb-6 text-muted"><EmptyMark />Choose at least two compounds to compare.</p>}
      <div className="comparison-grid grid gap-3" style={{ "--comparison-columns": Math.max(2, selected.length) } as React.CSSProperties}>
        {selected.map(key => {
          const record = details[key];
          if (!record) {
            const label = records.find(r => r.slug === key)?.name ?? key;
            return (
              <div key={key} className="min-w-0 rounded-xl border border-rule p-4">
                <h2 className={heading}>{label}</h2>
                {record === null ? <>
                  <p role="alert">Could not load this record.</p>
                  <button className="mr-4 min-h-11 underline" onClick={() => setDetails(previous => {
                    const next = { ...previous };
                    delete next[key];
                    return next;
                  })}>Retry</button>
                </> : <LoadingRecord slug={key} save={setDetails} />}
                <button className="min-h-11 underline" onClick={() => toggle(key)}>Remove</button>
              </div>
            );
          }
          const { slug, name, market, status, category, molecular, claims, related } = record;
          return (
            <article data-research-compound={slug} key={slug} className="comparison-card min-w-0 rounded-xl border border-rule bg-paper-raised">
              <header className="comparison-heading sticky z-10 flex flex-wrap items-center justify-between gap-x-2 rounded-t-xl border-b border-rule bg-paper-raised px-4 py-2">
                <h2 className="font-serif text-xl"><Link href={`/compounds/${slug}`} className="hover:text-nitrogen"><Cited>{name}</Cited></Link></h2>
                <button type="button" aria-label={`Remove ${name} from comparison`} onClick={() => toggle(slug)} className="min-h-11 text-sm text-nitrogen underline">Remove</button>
              </header>
              <div className="comparison-fields space-y-5 px-4 py-4">
                <div>
                  <h3 className={heading}>Molecular data and status</h3>
                  <dl className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm [&_dd]:break-words [&_dt]:text-muted">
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
                  {molecular.chains.length ? (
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

                        {claim.placeholder && <p className="text-stub">Placeholder citation</p>}
                        <p>{claim.text}</p>
                        <ClaimSource claim={claim} />
                        <Link href={`/compounds/${slug}#claim-${claim.id}`} className="text-nitrogen underline">Open catalog claim</Link>
                      </li>
                    ))}
                  </ul> : <p className="mt-1 text-sm text-muted">No cited claims</p>}
                  <EvidenceExport slug={slug} name={name} />
                </div>
                <div>
                  <h3 className={heading}>Nearby catalog records</h3>
                  {related.length ? <ul className="mt-1 space-y-1 text-sm">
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
