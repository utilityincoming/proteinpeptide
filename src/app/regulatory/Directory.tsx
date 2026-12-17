"use client";

import { Cited } from "@/components/Cited";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { MARKET_LABELS, MARKET_META } from "@/lib/compound";
import { filterRegulatory, type RegulatoryRecord } from "@/lib/regulatory";

const field = "mt-1 block min-h-11 w-full rounded-lg border border-rule bg-paper-raised px-3 font-normal";
const sources = ["FDA", "DailyMed", "none"];
const empty = { q: "", market: "", source: "" };

export function Directory({ records }: { records: RegulatoryRecord[] }) {
  const params = useSearchParams();
  const [filters, setFilters] = useState(() => ({
    q: params.get("q") ?? "",
    market: MARKET_LABELS.find(m => m === params.get("market")) ?? "",
    source: sources.find(s => s === params.get("source")) ?? "",
  }));
  function update(change: Partial<typeof empty>) {
    const next = { ...filters, ...change };
    setFilters(next);
    const search = new URLSearchParams(Object.entries(next).filter(([, value]) => value)).toString();
    window.history.replaceState(null, "", location.pathname + (search ? "?" + search : ""));
  }
  const results = filterRegulatory(records, filters.q, filters.market, filters.source);
  return <>
    <div className="grid gap-3 font-semibold sm:grid-cols-3">
      <label>Name, alias or citation
        <input type="search" className={field} value={filters.q} onChange={e => update({ q: e.target.value })} />
      </label>
      <label>Catalog label
        <select className={field} value={filters.market} onChange={e => update({ market: e.target.value })}>
          <option value="">All labels</option>
          {MARKET_LABELS.map(m => <option key={m} value={m}>{MARKET_META[m].label} ({records.filter(r => r.market === m).length})</option>)}
        </select>
      </label>
      <label>Linked citation
        <select className={field} value={filters.source} onChange={e => update({ source: e.target.value })}>
          <option value="">All records</option>
          {sources.map(s => <option key={s} value={s}>{s === "none" ? "Neither source" : s}</option>)}
        </select>
      </label>
    </div>
    <div className="my-3 flex items-center justify-between">
      <p role="status">{results.length} of {records.length} records</p>
      <button className="min-h-11 text-nitrogen underline" onClick={() => update(empty)}>Reset filters</button>
    </div>
    {!results.length && <p>Try a shorter name or clear a filter.</p>}
    <ul className="divide-y divide-rule border-t border-rule">
      {results.map(r => <li key={r.slug} className="grid gap-3 py-5 [overflow-wrap:anywhere] sm:grid-cols-3">
        <div>
          <Link prefetch={false} className="font-serif text-xl text-nitrogen underline" href={"/compounds/" + r.slug}>{r.name}</Link>
          <p className="mt-1">{MARKET_META[r.market].label}</p>
          <p className="text-sm text-muted">Record reviewed {r.lastReviewed}</p>
        </div>
        <div className="space-y-3 sm:col-span-2">
          {!r.documents.length && <p className="text-muted">No FDA or DailyMed citation linked in this record.</p>}
          {r.documents.map(d => <div key={d.id}>
            <p className="text-sm text-muted">{d.kind} · Source date {d.date}</p>
            <Cited><a className="underline" href={d.url}>{d.source}</a></Cited>{" "}
            <Link prefetch={false} className="text-nitrogen underline" href={"/compounds/" + r.slug + "#claim-" + d.id}>Read claim</Link>
          </div>)}
        </div>
      </li>)}
    </ul>
  </>;
}
