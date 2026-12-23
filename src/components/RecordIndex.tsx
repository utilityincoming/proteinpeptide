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
    <div className="space-y-10">
      <Suspense><CatalogUrlState sync={sync} /></Suspense>
      <div className="flex flex-col gap-4 rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
        <div role="search" aria-label="Compound catalog filters">
          <label htmlFor="compound-search" className="block text-base font-semibold text-ink">
            Search compounds
          </label>
          <input
            ref={input}
            id="compound-search"
            type="search"
            aria-controls="catalog-results"
            value={filters.q}
            onFocus={() => setInteracted(true)}
            onChange={(event) => update({ ...filters, q: event.target.value })}
            placeholder={chartsOnly ? "Compound, trial or outcome" : "Name, alias, sequence, category, or claim"}
            className="mt-2 min-h-12 w-full rounded-lg border border-muted/60 bg-paper-raised px-3 text-base text-ink placeholder:text-muted"
          />
          <fieldset className="mt-2 flex flex-wrap gap-x-6">
            <legend className="sr-only">Catalog filters</legend>
            {([["cited", "Only entries with verified citations"], ["chart", "Has clinical chart"]] as const).map(([key, label]) => (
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
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <p role="status" className="text-muted">
            {waiting ? (error ? "Search could not load." : "Loading catalog search…") : count === 0 ? "No matching compounds" : `${count} ${count === 1 ? "compound" : "compounds"}`}
          </p>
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
            <ul className="grid gap-2 sm:grid-cols-3">
              {visible.map((part) => {
                const count = part.total;
                return (
                  <li key={part.meta.id} className="max-w-full">
                    <a
                      href={`#${part.meta.id}`}
                      className="flex h-full flex-col justify-between gap-1 rounded-lg border border-rule bg-nitrogen-wash/50 px-3 py-2 text-sm font-semibold leading-snug text-ink transition-colors hover:border-nitrogen hover:bg-nitrogen-wash"
                    >
                      {part.meta.label}
                      <span className="text-sm font-normal text-muted tabular-nums">
                        {count} {count === 1 ? "compound" : "compounds"}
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
              <div key={part.meta.id} className="space-y-8">
                <header>
                  <h3
                    id={part.meta.id}
                    tabIndex={-1}
                    className="scroll-mt-24 font-serif text-3xl text-ink"
                  >
                    <Mark size={12} tone="mono" className="mr-2 inline-block align-[0.13em] text-reference" />
                    {part.meta.label}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                    {part.meta.description}
                    {shown < part.total && ` Showing the first ${shown} of ${part.total} records.`}
                  </p>
                  {otherClasses.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-x-4 text-sm">
                      <span className="inline-flex min-h-11 items-center text-muted">More classes</span>
                      {otherClasses.map((section) => (
                        <Link key={section.href} prefetch={false} href={section.href} className="inline-flex min-h-11 items-center text-nitrogen underline">
                          {section.meta.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </header>
                {part.classes.filter((section) => section.compounds.length > 0).map((section) => (
                  <section
                    key={`${part.meta.id}-${section.meta.id}`}
                    aria-labelledby={`${part.meta.id} ${part.meta.id}-${section.meta.id}`}
                  >
                    <div className="flex items-baseline justify-between gap-4 border-b-2 border-ink pb-1.5">
                      <h4
                        id={`${part.meta.id}-${section.meta.id}`}
                        className="scroll-mt-24 font-serif text-2xl text-ink"
                      >
                        <Link prefetch={false} href={section.href} className="underline decoration-rule underline-offset-4 hover:text-nitrogen">{section.meta.label}</Link>
                      </h4>
                      <p className="text-xs tracking-[0.12em] text-nitrogen uppercase">
                        {section.total}
                      </p>
                    </div>
                    <p className="mt-2 text-sm text-muted">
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
                      className="inline-flex min-h-11 items-center font-semibold text-nitrogen underline"
                    >
                      View all {part.total} records in {part.meta.label}
                    </button>
                  )
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
