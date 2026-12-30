"use client";

import { Mark } from "./Mark";
import { EmptyMark } from "@/components/Cited";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { CatalogFilters } from "./CatalogFilters";
import { CatalogRow } from "./CatalogRow";
import { useCatalogSearch } from "./useCatalogSearch";
import { emptyFilters, filterKeys, hiddenByRange, readFilters, searchCatalog, type Filters, type SearchEntry } from "@/lib/catalog-search";
import type { catalogByPart } from "@/lib/catalog";
import type { Compound, EvidenceTier } from "@/lib/compound";

type Part = ReturnType<typeof catalogByPart>[number];
export type CatalogEntry = Pick<Compound, "slug" | "name" | "kind" | "market"> & {
  tiers: EvidenceTier[];
  chartTrial?: string;
};

export type CatalogParts = {
  meta: Part["meta"];
  total: number;
  classes: { href: string; total: number; meta: Part["classes"][number]["meta"]; compounds: CatalogEntry[] }[];
}[];

function visibleParts(parts: CatalogParts, entries: SearchEntry[], expanded: string[], active: boolean): CatalogParts {
  return parts.map((part) => {
    if (!active && !expanded.includes(part.meta.id)) return part;
    const rows = entries.filter((entry) => entry.part === part.meta.id);
    const classes = part.classes.flatMap(section => {
      const compounds = rows.filter(entry => entry.category === section.meta.id);
      return compounds.length ? [{ ...section, compounds, total: compounds.length }] : [];
    });
    return { ...part, classes, total: rows.length };
  }).filter((part) => part.total > 0);
}

function CatalogUrlState({ sync }: { sync: (params: URLSearchParams) => void }) {
  const urlParams = useSearchParams();
  // Router transitions can lag behind typing. Read the latest history entry.
  useEffect(() => { sync(new URLSearchParams(window.location.search)); }, [urlParams, sync]);
  return null;
}

export function RecordIndex({ parts }: { parts: CatalogParts }) {
  const input = useRef<HTMLInputElement>(null);
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [interacted, setInteracted] = useState(false);
  const hasAdvanced = Object.entries(filters).some(([key, value]) =>
    !["q", "cited", "chart"].includes(key) && value !== "");
  const chartsOnly = filters.chart === "1";
  const active = Object.values(filters).some((value) => value.trim() !== "");
  const [expanded, setExpanded] = useState<string[]>([]);
  const { entries, error, retry } = useCatalogSearch(active || interacted || expanded.length > 0);
  const waiting = active && !entries;
  const visible = entries
    ? visibleParts(parts, active ? searchCatalog(entries, filters) : entries, expanded, active)
    : waiting ? [] : parts;

  const sync = useCallback((params: URLSearchParams) => {
    setFilters((current) => {
      const next = readFilters(params);
      return filterKeys.every((key) => current[key].trim() === next[key]) ? current : next;
    });
  }, []);

  function update(next: Filters) {
    setFilters(next);
    const url = new URL(window.location.href);
    for (const key of filterKeys) {
      if (next[key].trim()) url.searchParams.set(key, next[key].trim());
      else url.searchParams.delete(key);
    }
    window.history.replaceState(null, "", url);
  }

  const count = visible.reduce((sum, part) => sum + part.total, 0);

  const recover = entries && !count && filters.q.trim() &&
    filterKeys.some(key => key !== "q" && filters[key]);
  const queryOnly = { ...emptyFilters, q: filters.q };
  const filtersOnly = { ...filters, q: "" };
  const queryCount = recover ? searchCatalog(entries, queryOnly).length : 0;
  const filterCount = recover ? searchCatalog(entries, filtersOnly).length : 0;

  function restore(next: Filters) {
    update(next);
    input.current?.focus();
  }

  return (
    <div className="space-y-6">
      <Suspense><CatalogUrlState sync={sync} /></Suspense>
      <div className="rounded-xl border border-rule bg-paper-raised px-3 py-3 sm:px-5 sm:py-4">
        <div role="search" aria-label="Compound catalog filters">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <label htmlFor="compound-search" className="font-semibold text-ink">Search compounds</label>
            <p role="status" className="text-sm text-muted tabular-nums">
              {waiting ? (error ? "Search could not load." : "Loading catalog search…") : count === 0 ? "No matching compounds" : `${count} ${count === 1 ? "compound" : "compounds"}`}
            </p>
          </div>
          <input
            ref={input}
            id="compound-search"
            type="search"
            aria-controls="catalog-results"
            value={filters.q}
            onFocus={() => setInteracted(true)}
            onChange={(event) => update({ ...filters, q: event.target.value })}
            placeholder={chartsOnly ? "Compound, trial or outcome" : "Name, alias, sequence or claim"}
            className="mt-2 min-h-12 w-full rounded-lg border border-muted/60 bg-paper-raised px-3 text-base text-ink placeholder:text-muted"
          />
          <fieldset className="mt-1 flex min-w-0 flex-wrap justify-between gap-x-2 sm:justify-start sm:gap-x-6">
            <legend className="sr-only">Catalog filters</legend>
            {([["cited", "Verified citations"], ["chart", "Clinical chart"]] as const).map(([key, label]) => (
              <label key={key} className="inline-flex min-h-11 items-center gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={filters[key] === "1"}
                  onChange={(event) => update({ ...filters, [key]: event.target.checked ? "1" : "" })}
                  aria-controls="catalog-results"
                  className="h-4 w-4 shrink-0 accent-nitrogen"
                />
                <span>{label}</span>
              </label>
            ))}
          </fieldset>
        </div>
        <details open={hasAdvanced || undefined}>
          <summary className="min-h-11 py-3 text-sm font-semibold text-nitrogen">Advanced filters</summary>
          <CatalogFilters filters={filters} hidden={entries && active ? hiddenByRange(entries, filters) : undefined} update={(key, value) => update({ ...filters, [key]: value })} />
        </details>
        <div className="flex flex-wrap items-center justify-between gap-x-2 text-sm">
          {chartsOnly && (
            <Link href="/clinical-research?chart=1" className="order-last inline-flex min-h-11 w-full sm:order-none sm:w-auto items-center font-semibold text-nitrogen hover:underline">
              Browse all charts by study →
            </Link>
          )}
          {active && (
            <button type="button" onClick={() => update(emptyFilters)} className="min-h-11 font-semibold text-nitrogen underline">Clear filters</button>
          )}
        </div>
        {waiting && error && <button type="button" onClick={retry} className="min-h-11 self-start text-sm text-nitrogen underline">Retry</button>}
        {visible.length > 0 && (
          <nav aria-label="Catalog parts">
            <ul className="grid divide-y divide-rule border-t border-rule sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:pt-3">
              {visible.map((part) => {
                const count = part.total;
                return (
                  <li key={part.meta.id} className="max-w-full">
                    <a
                      href={`#${part.meta.id}`}
                      className="flex h-full min-h-11 items-center justify-between gap-2 py-1 text-sm font-semibold leading-snug text-nitrogen hover:bg-nitrogen-wash sm:flex-col sm:items-start sm:gap-1 sm:px-3"
                    >
                      {part.meta.label}
                      <span className="flex items-center gap-2 font-normal text-ink-soft tabular-nums">
                        {count} <span className="sr-only sm:not-sr-only">{count === 1 ? "compound" : "compounds"}</span>
                        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 text-nitrogen" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M8 2v12m-5-5 5 5 5-5" />
                        </svg>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>

      <div id="catalog-results" className="space-y-10 max-lg:[content-visibility:auto] max-lg:[contain-intrinsic-height:auto_2500px]">
        {waiting ? null : visible.length === 0 ? (
          <div className="rounded-xl border border-dashed border-rule px-4 py-5">
            <EmptyMark />
            <p className="text-base text-ink">No compounds match.</p>
            <div className="mt-3 flex flex-col items-start text-sm font-semibold text-nitrogen [&>button]:underline">
              {queryCount > 0 && (
                <button type="button" onClick={() => restore(queryOnly)} className="min-h-11 text-left">
                  Keep search and remove filters ({queryCount})
                </button>
              )}
              {filterCount > 0 && (
                <button type="button" onClick={() => restore(filtersOnly)} className="min-h-11 text-left">
                  Clear search and keep filters ({filterCount})
                </button>
              )}
              <button type="button" onClick={() => restore(emptyFilters)} className="min-h-11">
                Reset filters
              </button>
            </div>
          </div>
        ) : (
          visible.map((part) => {
            const shown = part.classes.reduce((sum, section) => sum + section.compounds.length, 0);
            const otherClasses = part.classes.filter((section) => !section.compounds.length);
            return (
              <div key={part.meta.id} className="space-y-5">
                <header>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      id={part.meta.id}
                      tabIndex={-1}
                      className="scroll-mt-24 font-serif text-2xl leading-tight text-ink sm:text-3xl"
                    >
                      <Mark size={12} tone="mono" className="mr-2 inline-block align-[0.13em] text-reference" />
                      {part.meta.label}
                    </h3>
                    <a href="#record" className="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-semibold text-nitrogen hover:underline">
                      Filters
                      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M8 14V2m-5 5 5-5 5 5" />
                      </svg>
                    </a>
                  </div>
                  <p className="mt-1 max-w-xl text-sm text-muted">
                    {part.meta.description}
                    {shown < part.total && ` Showing the first ${shown} of ${part.total} records.`}
                  </p>
                </header>
                {part.classes.filter((section) => section.compounds.length > 0).map((section) => (
                  <section
                    key={`${part.meta.id}-${section.meta.id}`}
                    aria-labelledby={`${part.meta.id} ${part.meta.id}-${section.meta.id}`}
                  >
                    <div className="flex items-baseline justify-between gap-4 border-b-2 border-ink pb-1.5">
                      <h4
                        id={`${part.meta.id}-${section.meta.id}`}
                        className="scroll-mt-24 text-lg font-semibold text-ink"
                      >
                        <Link prefetch={false} href={section.href} className="text-nitrogen hover:underline hover:underline-offset-4">{section.meta.label}</Link>
                      </h4>
                      <p className="shrink-0 text-sm text-muted tabular-nums">
                        {section.total} {section.total === 1 ? "record" : "records"}
                      </p>
                    </div>
                    <p className="mt-1.5 text-sm text-muted">
                      {section.meta.description}
                    </p>
                    <ul className="mt-2">
                      {section.compounds.map(compound => (
                        <CatalogRow key={compound.slug} compound={compound} chartsOnly={chartsOnly} />
                      ))}
                    </ul>
                  </section>
                ))}
                {shown < part.total && (
                  expanded.includes(part.meta.id) ? (
                    error ? (
                      <button type="button" onClick={retry} className="min-h-11 text-nitrogen underline">Retry loading this part</button>
                    ) : <p role="status">Loading all records…</p>
                  ) : (
                    <button type="button" aria-controls="catalog-results"
                      onClick={() => setExpanded((current) => [...current, part.meta.id])}
                      className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-rule bg-paper-raised px-3 py-2 text-sm font-semibold text-nitrogen hover:border-nitrogen hover:bg-nitrogen-wash"
                    >
                      View all {part.total} records in {part.meta.label}
                    </button>
                  )
                )}
                {otherClasses.length > 0 && (
                  <div className="flex flex-wrap gap-x-4 text-sm">
                    <span className="inline-flex min-h-11 items-center text-muted">More classes</span>
                    {otherClasses.map((section) => (
                      <Link key={section.href} prefetch={false} href={section.href} className="inline-flex min-h-11 items-center text-nitrogen underline">
                        {section.meta.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
