"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { chartEndpoints, findClinical, type ClinicalClaim } from "@/lib/clinical-research";

const field = "mt-1 block min-h-11 w-full rounded-lg border border-rule bg-paper-raised px-2 font-normal sm:px-3";
const facets = [
  ["population", "Population"], ["comparator", "Comparator"], ["duration", "Duration or follow-up"],
] as const;
const empty = { population: "", comparator: "", duration: "", q: "", compound: "", source: "", year: "", chart: "", endpoint: "", comparison: "" };

function searchQuery(filters: typeof empty) {
  return new URLSearchParams(Object.entries(filters).filter(([, value]) => value)).toString();
}

function CopySearchLink({ query }: { query: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const [manual, setManual] = useState("");
  async function copy() {
    const link = location.origin + location.pathname + "?" + query;
    try {
      await navigator.clipboard.writeText(link);
      setStatus("copied");
    } catch {
      setManual(link);
      setStatus("manual");
    }
  }
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-2">
      <button type="button" className="min-h-11 text-nitrogen underline" onClick={copy}>
        Copy search link
      </button>
      <span role="status">{status === "copied" ? "Link copied" : status === "manual" ? "Copy manually" : ""}</span>
      {status === "manual" && (
        <input readOnly aria-label="Search link" value={manual} onFocus={event => event.target.select()}
          className={field} />
      )}
    </div>
  );
}

type ResearchRow = ClinicalClaim & { comparisons: { href: string; label: string }[] };

export function Research({ rows }: { rows: ResearchRow[] }) {
  const params = useSearchParams();
  const endpoint = params.get("endpoint");
  const compounds = new Map(rows.map(r => [r.slug, r.name]));
  const sources = [...new Set(rows.map(r => r.source))].sort();
  const years = [...new Set(rows.map(r => r.date.slice(0, 4)).filter(Boolean))].sort().reverse();
  const options = facets.map(([key, label]) => ({
    key, label, values: [...new Set(rows.flatMap(r => r.chart ? [r.chart[key]] : []))].sort((a,b) => a.localeCompare(b, "en", { numeric: true })),
  }));
  const initial = (key: typeof facets[number][0]) => options.find(o => o.key === key)?.values.find(v => v === params.get(key)) ?? "";
  const [filters, setFilters] = useState(() => ({
    endpoint: chartEndpoints.find(group => group.id === (endpoint === "constipation-response" ? "bowel-response" : endpoint))?.id ?? "",
    chart: params.get("chart") === "1" ? "1" : "",
    comparison: params.get("comparison") === "1" ? "1" : "",
    q: params.get("q") ?? "",
    compound: [...compounds.keys()].find(s => s === params.get("compound")) ?? "",
    source: sources.find(s => s === params.get("source")) ?? "",
    year: years.find(y => y === params.get("year")) ?? "",
    population: initial("population"), comparator: initial("comparator"), duration: initial("duration"),
  }));
  const query = searchQuery(filters);
  function update(change: Partial<typeof empty>) {
    const next = { ...filters, ...change };
    setFilters(next);
    const search = searchQuery(next);
    window.history.replaceState(null, "", location.pathname + (search ? "?" + search : ""));
  }
  // Count alternatives before applying the current endpoint selection.
  const base = findClinical(rows, { ...filters, chart: "", endpoint: "" });
  const eligible = filters.comparison ? base.filter(row => row.comparisons.length > 0) : base;
  const charts = eligible.filter(row => row.chart);
  const results = filters.endpoint
    ? charts.filter(row => row.chart?.endpoint === filters.endpoint)
    : filters.chart ? charts : eligible;
  const resetButton = useRef<HTMLButtonElement>(null);
  const active = [
    { key: "q", label: filters.q && `Search “${filters.q}”`, clear: { q: "" } },
    { key: "compound", label: compounds.get(filters.compound), clear: { compound: "" } },
    { key: "source", label: filters.source, clear: { source: "" } },
    { key: "year", label: filters.year, clear: { year: "" } },
    {
      key: "endpoint",
      label: chartEndpoints.find(group => group.id === filters.endpoint)?.label
        ?? (filters.chart && "All clinical charts"),
      clear: { chart: "", endpoint: "" },
    },
    { key: "comparison", label: filters.comparison && "With comparisons", clear: { comparison: "" } },
    ...facets.map(([key]) => ({ key, label: filters[key], clear: { [key]: "" } })),
  ].filter(item => item.label);
  const comparisonCount = new Set(results.flatMap(row => row.comparisons.map(link => link.href))).size;
  const count = new Set(results.map(r => r.key)).size;
  return <>
    <div className="grid grid-cols-2 gap-x-3 gap-y-2 rounded-xl border border-rule bg-paper-raised p-4 text-base font-semibold sm:grid-cols-3">
      <label className="col-span-full">Search trials, findings, names or PMID
        <input type="search" className={field} value={filters.q} onChange={e => update({ q: e.target.value })} />
      </label>
      <label className="col-span-full min-w-0 sm:col-span-1">Compound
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
      <label className="col-span-full min-w-0 sm:col-span-2">Chart endpoint
        <select className={field} value={filters.endpoint || (filters.chart ? "all" : "")}
          onChange={event => {
            const value = event.target.value;
            update({ chart: value === "all" ? "1" : "", endpoint: value === "all" ? "" : value });
          }}>
          <option value="">All claims ({eligible.length})</option>
          <option value="all">Claims with charts ({charts.length})</option>
          <optgroup label="Charted outcomes">
            {chartEndpoints.map(group => (
              <option key={group.id} value={group.id}>
                {group.label} ({charts.filter(row => row.chart?.endpoint === group.id).length})
              </option>
            ))}
          </optgroup>
        </select>
      </label>
      {options.map(({ key, label, values }) => (
        <label key={key} className="col-span-full min-w-0 sm:col-span-1">{label}
          <select className={field} value={filters[key]} onChange={e => update({ [key]: e.target.value })}>
            <option value="">Any</option>
            {values.map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
      ))}
      <p className="col-span-full text-sm font-normal text-muted">
        Population, comparator and follow-up filters cover charted trials. Counts refer to claims. Two compounds can cite one trial.
      </p>
      <label className="col-span-full flex min-h-11 cursor-pointer items-center gap-2 self-end text-sm sm:col-span-1">
        <input type="checkbox" className="size-4 shrink-0 accent-nitrogen"
          checked={filters.comparison === "1"}
          onChange={event => update({ comparison: event.target.checked ? "1" : "" })} />
        Only studies with comparisons
      </label>
    </div>
    {active.length > 0 && (
      <div role="group" aria-label="Active filters" className="mt-3 flex flex-wrap gap-2 text-sm">
        {active.map(({ key, label, clear }) => (
          <button key={key} type="button" aria-label={`Remove ${label} filter`}
            className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-full bg-nitrogen-wash px-3 text-nitrogen hover:underline"
            onClick={({ currentTarget }) => {
              const adjacent = currentTarget.nextElementSibling ?? currentTarget.previousElementSibling;
              (adjacent instanceof HTMLButtonElement ? adjacent : resetButton.current)?.focus();
              update(clear);
            }}>
            <span className="truncate">{label}</span>
            <span aria-hidden="true" className="text-lg">×</span>
          </button>
        ))}
      </div>
    )}
    <div className="my-2 flex flex-wrap items-center justify-between gap-x-2 text-sm">
      {query && <CopySearchLink key={query} query={query} />}
      <p role="status">{results.length} {results.length === 1 ? "claim" : "claims"} · {count} {count === 1 ? "source" : "sources"}</p>
      <button ref={resetButton} className="min-h-11 text-nitrogen underline" onClick={() => update(empty)}>Reset filters</button>
    </div>
    {filters.comparison && (
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 text-sm">
        <span role="status">{comparisonCount} matching {comparisonCount === 1 ? "comparison" : "comparisons"}</span>
        <Link href="/compare#clinical-comparisons" prefetch={false}
          className="inline-flex min-h-11 items-center font-semibold text-nitrogen hover:underline">
          Browse all clinical comparisons →
        </Link>
      </div>
    )}
    {!results.length && (
      <p>No matching claims. {filters.comparison && findClinical(base, filters).length ? (
        <button className="min-h-11 text-nitrogen underline" onClick={() => update({ comparison: "" })}>
          Include studies without comparisons
        </button>
      ) : filters.endpoint ? (
        <button className="min-h-11 text-nitrogen underline" onClick={() => update({ endpoint: "", chart: "1" })}>
          Try all chart endpoints
        </button>
      ) : "Try fewer terms or clear a filter."}</p>
    )}
    <ul id="clinical-results" className="divide-y divide-rule border-t border-rule [overflow-wrap:anywhere]">
      {results.map(r => <li key={r.slug + "/" + r.id} className="grid gap-3 py-5 sm:grid-cols-3">
        <div>
          <h2 className="font-serif text-2xl text-ink">{r.name}</h2>
          <p className="mt-1 text-sm text-muted">{r.source} · {r.date}</p>
          {r.scope && <p className="text-sm text-muted">{r.scope}</p>}
          {r.chart && (
            <Link href={r.chart.path} prefetch={false}
              className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-lg bg-nitrogen-wash px-3 py-2 text-sm font-semibold text-nitrogen hover:underline">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 3h10M1 8h14M1 13h7" />
              </svg>
              <span>
                View {r.chart.trial} trial<span className="sr-only"> for {r.name}</span> →
                <span className="block font-normal text-ink-soft">{r.chart.title}</span>
              </span>
            </Link>
          )}
          {r.chart && <p className="mt-2 text-sm text-muted">{r.chart.comparator} · {r.chart.duration}</p>}
          {r.comparisons.map(({ href, label }) => (
            <Link key={href} href={href} prefetch={false}
              className="mt-1 flex min-h-11 items-center py-2 text-sm font-semibold text-nitrogen underline underline-offset-4">
              {label} →
            </Link>
          ))}
        </div>
        <div className="space-y-3 sm:col-span-2">
          <p>{r.text}</p>
          {r.limitation && <p className="text-sm text-ink-soft">{r.limitation}</p>}
          <p className="text-sm">{r.href ? <a data-primary-source="" className="underline" href={r.href}>{r.citation}</a> : r.citation}</p>
          <Link className="inline-block text-nitrogen underline" prefetch={false} href={"/compounds/" + r.slug + "#claim-" + r.id}>View claim in {r.name} record</Link>
        </div>
      </li>)}
    </ul>
  </>;
}
