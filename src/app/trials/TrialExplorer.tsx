"use client";

import { EmptyMark } from "@/components/Cited";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { CopySearchLink } from "@/components/CopySearchLink";
import { normalizeSearch } from "@/lib/search-text";

const facets = ["phase", "status", "endpoint", "year"] as const;
const empty = { phase: "", status: "", endpoint: "", year: "" };
type Row = typeof empty & {
  name: string; path: string; publicationId: string; sourceUrl: string; ids: string[]; compounds: string;
  date: string; participants: number | null; population: string; focus: string; terms: string;
};

const field = "mt-1 min-h-12 w-full min-w-0 rounded-lg border border-muted bg-paper-raised px-3 text-base font-normal text-ink";

const sorts = ["Relevance", "Newest", "Phase", "Alphabetical"];
const prefix = "#search=";

// Fragments keep searches out of server requests and preserve static rendering.
function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  window.addEventListener("trialsearch", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("trialsearch", onChange);
  };
}

function fragment() {
  return location.hash.startsWith(prefix) ? location.hash.slice(prefix.length) : "";
}

function serialize(state: typeof empty & { q: string; sort: string }) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(state)) {
    if (value && !(key === "sort" && value === sorts[0])) params.set(key, value);
  }
  return params.size ? prefix + params.toString() : "";
}

export function TrialExplorer({ rows }: { rows: Row[] }) {
  const hash = useSyncExternalStore(subscribe, fragment, () => "");
  const params = new URLSearchParams(hash);
  const query = params.get("q") ?? "";
  const sort = sorts.find(value => value === params.get("sort")) ?? sorts[0];
  const filters = { ...empty };
  for (const key of facets) {
    const value = params.get(key);
    if (value && rows.some(row => row[key] === value)) filters[key] = value;
  }
  const state = { q: query, ...filters, sort };
  const suffix = serialize(state);
  function update(change: Partial<typeof state>) {
    const next = serialize({ ...state, ...change });
    history.replaceState(null, "", location.pathname + location.search + next);
    // replaceState doesn't emit hashchange.
    window.dispatchEvent(new Event("trialsearch"));
  }

  const q = normalizeSearch(query.replace(/^(?:doi:\s*|https?:\/\/doi\.org\/)/i, "")).replace(/^pmid:?\s*(?=\d)/, "");
  const results = rows.flatMap(row => {
    if (facets.some(key => filters[key] && filters[key] !== row[key])) return [];
    const ids = [normalizeSearch(row.publicationId), ...row.ids.map(normalizeSearch)];
    const title = normalizeSearch(row.name + " " + row.compounds);
    const text = normalizeSearch([title, row.terms, row.population, row.focus, row.endpoint, ...ids].join(" "));
    if (/^(nct)?\d{6,}$/.test(q) ? !ids.includes(q) : !q.split(" ").every(word => text.includes(word))) return [];
    const rank = ids.includes(q) || normalizeSearch(row.name) === q ? 0 : title.includes(q) ? 1 : 2;
    return [{ row, rank }];
  }).sort((a, b) => {
    const byName = a.row.name.localeCompare(b.row.name, "en");
    if (sort === "Alphabetical") return byName;
    if (sort === "Phase") return a.row.phase.localeCompare(b.row.phase) || byName;
    return (sort === "Relevance" && a.rank - b.rank) || b.row.date.localeCompare(a.row.date) || byName;
  });

  function clear() {
    update({ ...empty, q: "" });
    document.getElementById("trial-query")?.focus();
  }

  return (
    <>
      <section aria-label="Search and filter studies" className="rounded-xl border border-rule bg-paper-raised p-4 sm:p-6">
        <label className="block font-semibold">Search studies
          <input id="trial-query" type="search" className={field + " placeholder:text-muted"} value={query}
            placeholder="Try GLP-1, STEP 1 or a PMID" onChange={e => update({ q: e.target.value })} />
        </label>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-[1fr_1fr_2fr_1fr]">
          {facets.map(key => {
            const values = [...new Set(rows.map(row => row[key]))].sort();
            if (key === "year") values.reverse();
            return (
              <label key={key} className={`min-w-0 text-sm font-semibold ${key === "endpoint" ? "col-span-2 sm:col-span-1" : ""}`}>
                {{ phase: "Phase", status: "Registry status", endpoint: "Endpoint", year: "Year" }[key]}
                <select className={field} value={filters[key]} onChange={e => update({ [key]: e.target.value })}>
                  <option value="">All</option>
                  {values.map(v => <option key={v}>{v}</option>)}
                </select>
              </label>
            );
          })}
          <button type="button" onClick={clear} className="min-h-12 self-end font-semibold text-nitrogen underline sm:hidden">Clear filters</button>
        </div>
      </section>
      <div className="my-4 flex flex-wrap items-center gap-x-5 gap-y-1">
        <p role="status" className="mr-auto font-semibold">{results.length} of {rows.length} reports</p>
        {suffix && <CopySearchLink key={suffix} suffix={suffix} />}
        <button type="button" onClick={clear} className="hidden min-h-11 font-semibold text-nitrogen underline sm:block">Clear filters</button>
        <label className="text-sm text-ink-soft">Sort by{" "}
          <select className="min-h-11 bg-paper font-semibold text-ink" value={sort} onChange={e => update({ sort: e.target.value })}>
            {sorts.map(v => <option key={v}>{v}</option>)}
          </select>
        </label>
      </div>
      {!results.length && (
        <div className="border-y border-rule py-12 text-center">
          <EmptyMark /><h2 className="font-serif text-2xl">No studies match these filters</h2>
          <p className="mt-2 text-ink-soft">Try a shorter name or remove a filter.</p>
          <button type="button" className="mt-3 min-h-11 font-semibold text-nitrogen underline" onClick={clear}>Show all studies</button>
        </div>
      )}
      <ul className="grid gap-4 md:grid-cols-2">
        {results.map(({ row }) => (
          <li key={row.path} className="flex min-w-0 flex-col rounded-xl border border-rule bg-paper-raised p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="rounded bg-nitrogen-wash px-2 py-1 font-semibold text-nitrogen">{row.phase === "Unknown" ? "Phase unknown" : row.phase}</span>
              <span className="text-ink-soft">{row.status === "Unknown" ? "Status unknown" : row.status}</span>
              <span className="ml-auto tabular-nums text-muted">{row.year}</span>
            </div>
            <h2 className="mt-3 font-serif text-2xl leading-tight">
              <Link prefetch={false} className="inline-flex min-h-11 items-center text-nitrogen underline-offset-4 hover:underline" href={row.path}>{row.name} →</Link>
            </h2>
            <p className="font-semibold">{row.compounds}</p>
            <p className="mt-1 text-sm text-ink-soft">{row.population} · {row.participants === null ? "Sample size unavailable" : `${row.participants.toLocaleString("en-US")} participants`}</p>
            <p className="mb-4 mt-4 flex-1 border-t border-rule pt-3 text-ink-soft"><span className="font-semibold text-reference">Results reported</span> · {row.focus}</p>
            <div className="flex flex-wrap gap-x-4 text-sm text-nitrogen underline underline-offset-4">
              <a className="inline-flex min-h-11 items-center" href={row.sourceUrl}>{row.publicationId.startsWith("10.") ? "DOI" : "PMID"} {row.publicationId}</a>
              {row.ids.map(id => <a key={id} className="inline-flex min-h-11 items-center" href={id.startsWith("NCT")
                ? `https://clinicaltrials.gov/study/${id}`
                : `https://www.clinicaltrialsregister.eu/ctr-search/trial/${id}/results`}>{id}</a>)}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
