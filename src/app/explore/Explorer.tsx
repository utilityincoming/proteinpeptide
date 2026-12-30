"use client";

import { EmptyMark } from "@/components/Cited";
import Link from "next/link";
import { useEffect, useState } from "react";
import { comparisonHref, useComparison } from "@/components/ComparisonState";
import { useCatalogSearch } from "@/components/useCatalogSearch";
import { downloadCsv } from "@/components/download-csv";
import { TierBadge } from "@/components/TierBadge";
import { CLASS_META, EVIDENCE_TIERS, MARKET_META, TIER_META } from "@/lib/compound";
import { explore, explorerCsv, type ExplorerRow } from "@/lib/explorer";
import { MASS_BASES, MASS_BASIS_META } from "@/lib/mass-basis";

const field = "mt-1 block min-h-11 w-full min-w-0 rounded-md border border-muted/60 bg-paper-raised px-2 text-base font-normal text-ink";
const action = "min-h-11 font-semibold text-nitrogen underline underline-offset-4";
const sorts = { name: "Name A–Z", count: "Fewest residues", "count-desc": "Most residues", mass: "Lowest mass", "mass-desc": "Highest mass" };

export function Explorer({ initialQuery, initialRows, total, availableTiers }: {
  initialQuery: string; initialRows: ExplorerRow[]; total: number; availableTiers: ExplorerRow["tiers"];
}) {
  const [params, setParams] = useState(() => new URLSearchParams(initialQuery));
  useEffect(() => {
    function restore() { setParams(new URLSearchParams(location.search)); }
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);
  const { entries, error, retry } = useCatalogSearch(true);
  const { selected, ready, toggle } = useComparison();
  const { rows: matches, tiers, issue, filters } = explore(entries ?? [], params);
  const waiting = !entries && params.toString() !== initialQuery;
  const rows = entries ? matches : waiting ? [] : initialRows;
  const [copy, setCopy] = useState("");
  function update(key: string, value: string) {
    const next = new URLSearchParams(location.search);
    if (key === "tier") {
      if (next.has(key, value)) next.delete(key, value);
      else next.append(key, value);
    } else if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
    setCopy("");
    window.history.replaceState(null, "", next.size ? "/explore?" + next : "/explore");
  }
  return (
    <form action="/explore" method="get" onSubmit={event => { if (entries) event.preventDefault(); }}
      className="mt-7 grid items-start gap-6 text-sm lg:grid-cols-[17rem_minmax(0,1fr)]">
      <aside aria-label="Filters" className="space-y-4 rounded-xl border border-rule bg-paper-raised p-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl">Filters</h2>
          <Link href="/explore" prefetch={false} className={action} onNavigate={event => {
            if (!entries) return;
            event.preventDefault();
            setParams(new URLSearchParams());
            setCopy("");
            window.history.replaceState(null, "", "/explore");
          }}>Reset filters</Link>
        </div>
        <label className="block font-semibold">Search
          <input className={field} type="search" name="q" placeholder="Name, alias or claim" value={filters.q} onChange={e => update("q", e.target.value)} />
        </label>
        <fieldset className="border-t border-rule pt-2">
          <legend className="pr-2 font-semibold">Cited evidence</legend>
          {EVIDENCE_TIERS.filter(t => tiers.includes(t) || availableTiers.includes(t)).map(t => (
            <label key={t} className="flex min-h-10 items-center gap-2">
              <input type="checkbox" className="size-4 accent-nitrogen" name="tier" value={t} checked={tiers.includes(t)} onChange={() => update("tier", t)} />
              {TIER_META[t].label}
            </label>
          ))}
          <select name="match" aria-label="Match evidence" className={field} value={params.get("match") ?? ""} onChange={e => update("match", e.target.value)}>
            <option value="">All selected tiers</option><option value="any">Any selected tier</option>
          </select>
        </fieldset>
        {!waiting && !issue && (
          <a href="#matches" className="block rounded-full bg-ink px-4 py-3 text-center font-semibold text-paper lg:hidden">
            View {rows.length} {rows.length === 1 ? "match" : "matches"} ↓
          </a>
        )}
        {([
          ["kind", "Type", { protein: "Protein", peptide: "Peptide" }],
          ["category", "Class", Object.fromEntries(Object.values(CLASS_META).map(c => [c.id, c.label]))],
          ["market", "Catalog status", Object.fromEntries(Object.values(MARKET_META).map(m => [m.id, m.label]))],
          ["massBasis", "What the mass covers", Object.fromEntries(MASS_BASES.map(id => [id, MASS_BASIS_META[id].label]))],
        ] as const).map(([key, label, options]) => (
          <label className="block font-semibold" key={key}>{label}
            <select name={key} aria-label={label} className={field} value={params.get(key) ?? ""} onChange={e => update(key, e.target.value)}>
              <option value="">All</option>
              {Object.entries(options).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
            </select>
          </label>
        ))}
        <label className="flex min-h-10 items-center gap-2">
          <input type="checkbox" className="size-4 accent-nitrogen" name="sequence" value="1" checked={params.get("sequence") === "1"} onChange={e => update("sequence", e.target.checked ? "1" : "")} />
          Has a sequence for alignment
        </label>
        {(["Residues", "Weight"] as const).map(key => (
          <fieldset key={key}>
            <legend className="font-semibold">{key === "Weight" ? "Molar mass (g/mol)" : "Residues"}</legend>
            <div className="mt-1 grid grid-cols-2 gap-2">
              {(["min", "max"] as const).map(bound => (
                <label key={bound} className="min-w-0 capitalize text-muted">{bound}
                  <input className={field} type="number" name={bound + key} min={key === "Weight" ? 0 : 1} step={key === "Weight" ? "any" : 1}
                    value={params.get(bound + key) ?? ""} onChange={e => update(bound + key, e.target.value)} />
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <p className="text-xs leading-relaxed text-muted">Ranges exclude missing values. Equal bounds match an exact value.</p>
        {!entries && <button type="submit" className={action}>Apply filters</button>}
      </aside>
      <section id="matches" tabIndex={-1} className="min-w-0 scroll-mt-[calc(var(--sticky-header-offset,9rem)+1rem)]" aria-label="Results">
        <div className="flex flex-wrap items-center justify-between gap-x-4 border-b border-rule pb-3">
          <h2 role="status" className="font-serif text-2xl">{issue || (waiting ? (error ? "Apply filters to update results" : "Updating results…") : rows.length + " of " + total + " compounds")}</h2>
          <select name="sort" aria-label="Sort results" className={field + " sm:w-auto"} value={params.get("sort") ?? "name"} onChange={e => update("sort", e.target.value)}>
            {Object.entries(sorts).map(([k, name]) => <option value={k} key={k}>{name}</option>)}
          </select>
          <div hidden={!ready} className="flex flex-wrap items-center gap-x-4">
            <button type="button" className={action} onClick={async () => {
              try { await navigator.clipboard.writeText(location.href); setCopy("Link copied"); }
              catch { setCopy("Copy the address from your browser"); }
            }}>Copy filter link</button>
            <button type="button" className={action + " disabled:text-muted"} disabled={!rows.length} onClick={() => downloadCsv("protein-peptide.csv", explorerCsv(rows))}>Export CSV</button>
            <span role="status">{copy}</span>
          </div>
        </div>
        {!!selected.length && <div className="flex flex-wrap items-center gap-2 rounded-lg bg-nitrogen-wash p-3">
          <strong>{selected.length} / 4</strong>
          {selected.map(slug => <button type="button" key={slug} className="min-h-10 rounded-md bg-paper-raised px-2" onClick={() => toggle(slug)}>
            {entries?.find(e => e.slug === slug)?.name ?? slug} <span aria-hidden>×</span><span className="sr-only">Remove</span>
          </button>)}
          {selected.length >= 2 && <Link className="rounded-full bg-ink px-4 py-3 font-semibold text-paper" href={comparisonHref(selected)}>Compare selected</Link>}
        </div>}
        {error && <button type="button" className={action} onClick={retry}>Retry loading catalog</button>}
        {!waiting && !issue && !rows.length && <p className="py-6"><EmptyMark />No matches. Try a wider range or remove a filter.</p>}
        <ul className="divide-y divide-rule">
          {rows.map(r => (
            <li data-explorer-record={r.slug} key={r.slug} className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div className="min-w-0 flex-1 basis-60">
                <Link prefetch={false} href={"/compounds/" + r.slug} className="font-serif text-xl text-nitrogen hover:underline">{r.name}</Link>
                <p className="my-1 text-muted">{CLASS_META[r.category].label} · {r.kind} · {MARKET_META[r.market].label}</p>
                <div className="flex flex-wrap gap-1">{r.tiers.map(t => <Link key={t} prefetch={false} href={"/compounds/" + r.slug + "#tier-" + t}><TierBadge tier={t} /></Link>)}</div>
                <Link prefetch={false} className="text-sm text-nitrogen underline" href={"/molecular-reference?compound=" + r.slug}>Mass and sequence</Link>
              </div>
              <div className="w-36 tabular-nums">
                <p>{r.count == null ? "Count unavailable" : r.count + " residues"}</p>
                <p className="text-muted">{r.weight == null ? "Mass unavailable" : r.weight + " g/mol"}</p>
                {r.weight != null && <p className="text-xs text-muted">{MASS_BASIS_META[r.massBasis].label}</p>}
              </div>
              <label hidden={!ready} className="flex min-h-11 items-center gap-2 text-nitrogen">
                <input type="checkbox" className="size-4 accent-nitrogen" aria-label={"Compare " + r.name} checked={selected.includes(r.slug)}
                  disabled={!ready || (selected.length >= 4 && !selected.includes(r.slug))} onChange={() => toggle(r.slug)} />Compare
              </label>
            </li>
          ))}
        </ul>
      </section>
    </form>
  );
}
