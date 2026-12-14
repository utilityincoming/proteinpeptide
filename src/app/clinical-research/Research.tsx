"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { findClinical, type ClinicalClaim } from "@/lib/clinical-research";

const field = "mt-1 block min-h-11 w-full rounded-lg border border-rule bg-paper-raised px-3 font-normal";
const empty = { q: "", compound: "", source: "", year: "" };

export function Research({ rows }: { rows: ClinicalClaim[] }) {
  const params = useSearchParams();
  const compounds = new Map(rows.map(r => [r.slug, r.name]));
  const sources = [...new Set(rows.map(r => r.source))].sort();
  const years = [...new Set(rows.map(r => r.date.slice(0, 4)).filter(Boolean))].sort().reverse();
  const [filters, setFilters] = useState(() => ({
    q: params.get("q") ?? "",
    compound: [...compounds.keys()].find(s => s === params.get("compound")) ?? "",
    source: sources.find(s => s === params.get("source")) ?? "",
    year: years.find(y => y === params.get("year")) ?? "",
  }));
  function update(change: Partial<typeof empty>) {
    const next = { ...filters, ...change };
    setFilters(next);
    const search = new URLSearchParams(Object.entries(next).filter(([, value]) => value)).toString();
    window.history.replaceState(null, "", location.pathname + (search ? "?" + search : ""));
  }
  const results = findClinical(rows, filters);
  const count = new Set(results.map(r => r.key)).size;
  return <>
    <div className="grid gap-3 rounded-xl border border-rule p-4 font-semibold sm:grid-cols-3">
      <label className="sm:col-span-3">Search findings, names, authors or PMID
        <input type="search" className={field} value={filters.q} onChange={e => update({ q: e.target.value })} />
      </label>
      <label className="min-w-0">Compound
        <select className={field} value={filters.compound} onChange={e => update({ compound: e.target.value })}>
          <option value="">All compounds</option>
          {[...compounds].sort((a,b) => a[1].localeCompare(b[1], "en")).map(([slug,name]) =>
            <option key={slug} value={slug}>{name}</option>)}
        </select>
      </label>
      <label>Source
        <select className={field} value={filters.source} onChange={e => update({ source: e.target.value })}>
          <option value="">All sources</option>
          {sources.map(s => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label>Year
        <select className={field} value={filters.year} onChange={e => update({ year: e.target.value })}>
          <option value="">All years</option>
          {years.map(y => <option key={y}>{y}</option>)}
        </select>
      </label>
    </div>
    <div className="my-3 flex items-center justify-between gap-2">
      <p role="status">{results.length} {results.length === 1 ? "claim" : "claims"} · {count} {count === 1 ? "source" : "sources"}</p>
      <button className="min-h-11 text-nitrogen underline" onClick={() => update(empty)}>Reset filters</button>
    </div>
    {!results.length && <p>No matching claims. Try fewer terms or clear a filter.</p>}
    <ul className="divide-y divide-rule border-t border-rule [overflow-wrap:anywhere]">
      {results.map(r => <li key={r.slug + "/" + r.id} className="grid gap-3 py-6 sm:grid-cols-3">
        <div>
          <h2 className="font-serif text-2xl text-ink">{r.name}</h2>
          <p className="mt-1 text-sm text-muted">{r.source} · {r.date}</p>
          {r.scope && <p className="text-sm text-muted">{r.scope}</p>}
        </div>
        <div className="space-y-3 sm:col-span-2">
          <p>{r.text}</p>
          {r.limitation && <p className="text-sm text-ink-soft">{r.limitation}</p>}
          <p className="text-sm">{r.href ? <a className="underline" href={r.href}>{r.citation}</a> : r.citation}</p>
          <Link className="inline-block text-nitrogen underline" prefetch={false} href={"/compounds/" + r.slug + "#claim-" + r.id}>View claim in {r.name} record</Link>
        </div>
      </li>)}
    </ul>
  </>;
}
