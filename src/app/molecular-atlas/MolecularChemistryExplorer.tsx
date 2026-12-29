"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { atlasRecordHref } from "@/lib/atlas-view";
import { chemistryCategories, filterChemistry, type ChemistryCategory, type ChemistryDataset, type ChemistryRecord } from "@/lib/chemistry-model";

const field = "mt-1 block min-h-11 w-full min-w-0 rounded-md border border-rule bg-paper px-3 text-sm text-ink";
const link = "text-nitrogen underline underline-offset-4 [overflow-wrap:anywhere]";
const button = "min-h-11 rounded-md border border-rule bg-paper px-3 py-2 text-sm font-semibold text-nitrogen hover:border-nitrogen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nitrogen";

function Source({ record, claimId }: { record: ChemistryRecord; claimId: string }) {
  const source = record.sources.find(item => item.id === claimId);
  if (!source) return null;
  return <div className="mt-2 border-t border-rule pt-2 text-xs leading-relaxed">
    <Link href={"/compounds/" + record.slug + "#claim-" + source.id} prefetch={false} className={link}>{source.source}</Link>
    <p className="mt-1 text-muted">Dated {source.date} · checked <time dateTime={source.checkedOn}>{source.checkedOn}</time></p>
    {source.scope && <p className="mt-1 text-ink-soft">{source.scope}</p>}
    <div className="mt-1 flex flex-wrap gap-x-3">
      <a href={source.url} className={link}>Original source</a>
      {source.locator && <a href={source.locator.url} className={link}>{source.locator.label}</a>}
    </div>
  </div>;
}

function Inspector({ record, category }: { record: ChemistryRecord; category: ChemistryCategory | "" }) {
  const groups = Object.entries(chemistryCategories).flatMap(([id, label]) => {
    const observations = record.observations.filter(item => item.category === id && (!category || item.category === category));
    return observations.length ? [{ id, label, observations }] : [];
  });
  return <section aria-labelledby="chemistry-record-heading" className="mt-4 min-w-0 rounded-lg border border-rule bg-paper p-4">
    <p className="text-xs text-muted">{record.family} · {record.residueCount} displayed residues · {record.chainCount} {record.chainCount === 1 ? "chain" : "chains"}</p>
    <h3 id="chemistry-record-heading" className="mt-1 font-serif text-2xl text-ink [overflow-wrap:anywhere]">{record.name}</h3>
    {record.form && <p className="mt-1 text-sm text-ink-soft">{record.form}</p>}
    <p className="mt-2 text-xs text-muted">{record.numbering}</p>
    <div className="mt-2 flex flex-wrap gap-x-4">
      <Link href={"/compounds/" + record.slug + "#architecture"} prefetch={false} className={link + " inline-flex min-h-11 items-center text-sm"}>Backbone and citations</Link>
      <Link href={atlasRecordHref(record.slug)} prefetch={false} className={link + " inline-flex min-h-11 items-center text-sm"}>Focus in atlas</Link>
    </div>
    {groups.length === 0 && <p className="mt-2 text-sm text-ink-soft">No matching chemistry annotations or explicit terminal notation filed in this projection.</p>}
    {groups.map(group => <section key={group.id} className="mt-4 border-t border-rule pt-3">
      <h4 className="font-semibold text-ink">{group.label}</h4>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">{group.observations.map((item, i) => <li key={i} data-chemistry-observation={item.category} className="min-w-0 rounded-md border border-rule bg-paper-raised p-3">
        <p className="text-xs text-muted">{item.format === "notation" ? "Explicit terminal notation" : item.format === "token" ? "Filed residue token" : "Filed annotation"}</p>
        <p className="mt-1 font-semibold text-sm text-ink [overflow-wrap:anywhere]">{item.label}{item.format === "notation" && item.token && <span className="ml-2 font-mono">{item.token}</span>}</p>
        <p className="mt-1 text-xs text-ink-soft">{item.positions.map(pos => pos.chain + " " + pos.position).join(" · ")}</p>
        <Source record={record} claimId={item.claimId} />
      </li>)}</ul>
    </section>)}
    {record.notes.length > 0 && <details className="mt-4 border-t border-rule">
      <summary className="min-h-11 cursor-pointer py-3 font-semibold text-sm text-nitrogen">Filed scope and structural notes ({record.notes.length})</summary>
      <ul className="space-y-3">{record.notes.map((note, i) => <li key={i} className="text-sm leading-relaxed text-ink-soft">
        {note.label}<Source record={record} claimId={note.claimId} />
      </li>)}</ul>
    </details>}
  </section>;
}

function Explorer({ data }: { data: ChemistryDataset }) {
  const [category, setCategory] = useState<ChemistryCategory | "">("");
  const [family, setFamily] = useState("");
  const [query, setQuery] = useState("");
  const [slug, setSlug] = useState("bremelanotide");
  const input = useRef<HTMLSelectElement>(null);
  useEffect(() => { input.current?.focus(); }, []);
  const families = [...new Set(data.records.map(record => record.family))].sort((a, b) => a.localeCompare(b, "en"));
  const results = useMemo(() => filterChemistry(data.records, category, family, query), [data, category, family, query]);
  const selected = results.find(record => record.slug === slug) ?? results[0];

  return <div data-chemistry-loaded="" className="mt-4">
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <label className="min-w-0 text-sm font-semibold">Chemistry category
        <select ref={input} value={category} onChange={event => setCategory(event.target.value as ChemistryCategory | "")} className={field}>
          <option value="">All filed records</option>
          {data.categories.map(item => <option key={item.category} value={item.category}>{chemistryCategories[item.category]} ({item.records})</option>)}
        </select>
      </label>
      <label className="min-w-0 text-sm font-semibold">Molecular class
        <select value={family} onChange={event => setFamily(event.target.value)} className={field}>
          <option value="">All molecular classes</option>{families.map(item => <option key={item}>{item}</option>)}
        </select>
      </label>
      <label className="min-w-0 text-sm font-semibold">Search names or annotations
        <input value={query} onChange={event => setQuery(event.target.value)} type="search" maxLength={256} placeholder="e.g. amide or D-2-Nal" className={field} />
      </label>
    </div>
    <p role="status" className="mt-2 text-sm text-muted">{results.length} of {data.recordCount} illustrated records match. Category counts count records, not chemical groups.</p>
    {selected ? <>
      <label className="mt-3 block min-w-0 text-sm font-semibold">Inspect compound
        <select value={selected.slug} onChange={event => setSlug(event.target.value)} className={field}>
          {results.map(record => <option key={record.slug} value={record.slug}>{record.name}</option>)}
        </select>
      </label>
      <Inspector record={selected} category={category} />
    </> : <p className="mt-3 rounded-md border border-rule bg-paper p-3 text-sm text-ink-soft">No matching filed records. Try another category, class or term.</p>}
  </div>;
}

export function MolecularChemistryExplorer() {
  const [data, setData] = useState<ChemistryDataset | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  async function open() {
    setStatus("loading");
    try {
      const response = await fetch("/molecular-chemistry.json");
      if (!response.ok) throw new Error("Chemistry dataset unavailable");
      const next = await response.json() as ChemistryDataset;
      if (next.schemaVersion !== 1 || !Array.isArray(next.records) || next.recordCount !== next.records.length || !Array.isArray(next.categories)) throw new Error("Unsupported dataset");
      setData(next);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }
  return <section id="molecular-chemistry" aria-labelledby="molecular-chemistry-title" className="mt-4 scroll-mt-36 rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
    <h2 id="molecular-chemistry-title" className="font-serif text-xl text-ink">Molecular chemistry explorer</h2>
    <p className="mt-1 text-sm leading-relaxed text-ink-soft">Browse explicitly filed covalent topology, terminal notation, attached groups and modified residue tokens. An annotation may describe a predicted or similarity-based site; it does not establish occupancy or a complete chemical structure.</p>
    <div className="mt-3 flex flex-wrap items-center gap-x-4">
      {!data && <button type="button" data-chemistry-open="" className={button} onClick={open} disabled={status === "loading"}>{status === "loading" ? "Loading chemistry…" : status === "error" ? "Retry chemistry explorer" : "Open chemistry explorer"}</button>}
      <a href="/molecular-chemistry.json" download="molecular-chemistry.json" className={link + " inline-flex min-h-11 items-center text-sm"}>Download chemistry inventory (JSON)</a>
    </div>
    {status === "loading" && <p role="status" className="mt-2 text-sm text-muted">Loading the filed annotation inventory.</p>}
    {status === "error" && <p role="alert" className="mt-2 text-sm text-ink-soft">The chemistry inventory could not be loaded. Retry or use the download.</p>}
    {data && <Explorer data={data} />}
    <p className="mt-3 text-xs text-muted">This inventory does not infer unannotated bonds or terminal groups, glycan structures, mass, a 3D conformation, or biological equivalence. Multiple observations may describe the same chemical feature.</p>
  </section>;
}
