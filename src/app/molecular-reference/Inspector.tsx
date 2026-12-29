"use client";

import { Cited } from "@/components/Cited";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { molarMass, type molecularRecord } from "@/lib/molecular-reference";
import { MASS_BASIS_META } from "@/lib/mass-basis";
import { evidenceDate, type EvidenceSource } from "@/lib/evidence-copy";

type Entry = ReturnType<typeof molecularRecord>;

function Citation({ source }: { source?: EvidenceSource }) {
  if (!source) return null;
  return <p className="mt-2 text-sm text-muted">
    <Cited><a className="text-nitrogen underline" href={source.url}>{source.source}</a> · {source.tier} · {evidenceDate(source)}</Cited>
  </p>;
}

function Sequence({ record }: { record: Entry }) {
  const [focus, setFocus] = useState({ chain: 0, index: 0 });
  const strand = record.strands[focus.chain];
  return <section className="mt-6 border-t border-rule pt-5">
    <h2 className="font-serif text-2xl">Sequence</h2>
    {strand && <>
      <p className="my-2 text-ink-soft">Select a residue. Positions start at 1 in each chain.</p>
      <output className="block font-mono text-nitrogen">{strand.name} · Position {focus.index + 1} of {strand.residues.length} · {strand.residues[focus.index]}</output>
      {record.strands.map(({ name, residues }, chain) => <div key={name} className="my-4">
        {record.strands.length > 1 && <h3 className="mb-2 font-semibold">{name}</h3>}
        <div className="flex flex-wrap gap-1">
          {residues.map((symbol, index) => {
            const active = focus.chain === chain && focus.index === index;
            return <button key={index} aria-pressed={active} aria-label={name + " position " + (index + 1) + " " + symbol}
              onClick={() => setFocus({ chain, index })}
              className={"min-h-12 min-w-11 rounded-md border border-rule px-2 font-mono " + (active ? "bg-ink text-paper" : "bg-paper-raised hover:underline")}>
              <span className="block text-xs">{index + 1}</span>{symbol}
            </button>;
          })}
        </div>
      </div>)}
    </>}
    {record.notation ? <p className="mt-4 font-mono text-sm"><strong>Original notation</strong><br />{record.notation}</p>
      : !strand && <p>Sequence unavailable in this record.</p>}
    <Citation source={record.sequenceSource} />
  </section>;
}

export function Inspector({ records }: { records: Entry[] }) {
  const slug = useSearchParams().get("compound") ?? "bpc-157";
  const record = records.find(r => r.slug === slug);
  const [kg, setKg] = useState(false);
  return <div className="mt-7 text-ink [overflow-wrap:anywhere]">
    <label className="block font-semibold">Compound
      <select className="mt-2 block w-full rounded-lg border border-rule bg-paper-raised p-3" value={record?.slug ?? ""}
        onChange={event => window.history.replaceState(null, "", "?compound=" + encodeURIComponent(event.target.value))}>
        {!record && <option disabled value="">Choose a compound</option>}
        {records.map(r => <option key={r.slug} value={r.slug}>{r.name}</option>)}
      </select>
    </label>
    {!record ? <p>Unknown compound. Choose a catalog entry.</p> : <>
      <Link className="my-4 inline-block text-nitrogen underline" href={"/compounds/" + record.slug}>View {record.name} record</Link>
      {record.identityScope && <div data-molecular-identity-scope="" className="mb-4 border-l-2 border-reference pl-3 text-sm leading-relaxed text-ink-soft">
        {record.identityScope.form && <p className="font-semibold">{record.identityScope.form}</p>}
        <p>{record.identityScope.numbering}</p>
        <Link href={`/compounds/${record.slug}#claim-${record.identityScope.claimId}`} className="text-nitrogen underline underline-offset-4">Sequence reference</Link>
      </div>}
      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-xl border border-rule bg-paper-raised p-5">
          <h2 className="font-semibold">Molar mass</h2>
          {record.weight == null ? <p>Mass unavailable</p> : <>
            <output className="my-2 block font-serif text-3xl">{molarMass(record.weight, kg)}</output>
            <button className="min-h-11 text-nitrogen underline" onClick={() => setKg(!kg)}>Show in {kg ? "g/mol" : "kg/mol"}</button>
            <Citation source={record.weightSource} />
            <p className="mt-2 text-sm text-ink-soft"><strong>{MASS_BASIS_META[record.massBasis].label}</strong> · {MASS_BASIS_META[record.massBasis].meaning}</p>
          </>}
          {record.formula && <p className="mt-3 font-mono">Formula {record.formula}</p>}
          {record.formula && record.formulaSource?.url !== record.weightSource?.url && <Citation source={record.formulaSource} />}
        </section>
        <section className="rounded-xl border border-rule bg-paper-raised p-5">
          <h2 className="font-semibold">Residues</h2>
          {record.count == null ? <p>Count unavailable</p> : <>
            <p className="my-2 font-serif text-3xl">{record.count}</p>
            <p>{record.countBasis}</p>
            <Citation source={record.countSource} />
          </>}
          {record.precursorReference ? <div data-precursor-scope={record.precursorReference.kind} className="mt-3 border-t border-rule pt-3 text-sm">
            <p>{record.precursorReference.label} · {record.precursorReference.count} residues.</p>
            <p className="text-muted">Separate from the displayed backbone count.</p>
            <Citation source={record.precursorReference.source} />
          </div> : record.precursorCount && <p className="mt-3">The linked record lists {record.precursorCount} residues for the precursor. This is a separate count.</p>}
        </section>
      </div>
      <Sequence key={record.slug} record={record} />
    </>}
  </div>;
}
