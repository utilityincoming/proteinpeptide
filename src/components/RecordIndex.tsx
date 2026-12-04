"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { CatalogFilters } from "./CatalogFilters";
import { CompareButton } from "./ComparisonState";
import { useCatalogSearch } from "./useCatalogSearch";
import { emptyFilters, filterKeys, readFilters, searchCatalog, type Filters } from "@/lib/catalog-search";
import { KindMark } from "@/components/HomeFigures";
import type { catalogByPart } from "@/lib/catalog";
import { MARKET_META, TIER_META, type Compound, type EvidenceTier } from "@/lib/compound";

type Part = ReturnType<typeof catalogByPart>[number];
type CatalogEntry = Pick<Compound, "slug" | "name" | "kind" | "market"> & {
  tiers: EvidenceTier[];
};

export type CatalogParts = {
  meta: Part["meta"];
  classes: { href: string; meta: Part["classes"][number]["meta"]; compounds: CatalogEntry[] }[];
}[];

function visibleParts(parts: CatalogParts, hideStubs: boolean, matches?: Set<string>): CatalogParts {
  if (!hideStubs && !matches) return parts;
  const next: CatalogParts = [];
  for (const part of parts) {
    const classes = [];
    for (const section of part.classes) {
      const compounds = [];
      for (const compound of section.compounds) {
        if (hideStubs && compound.tiers.length === 0) continue;
        if (matches && !matches.has(compound.slug)) continue;
        compounds.push(compound);
      }
      if (compounds.length === 0) continue;
      classes.push({ ...section, compounds });
    }
    if (classes.length === 0) continue;
    next.push({ ...part, classes });
  }
  return next;
}

function CatalogUrlState({ sync }: { sync: (params: URLSearchParams) => void }) {
  const urlParams = useSearchParams();
  useEffect(() => { sync(new URLSearchParams(urlParams.toString())); }, [urlParams, sync]);
  return null;
}

export function RecordIndex({ parts }: { parts: CatalogParts }) {
  const [hideStubs, setHideStubs] = useState(false);
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [interacted, setInteracted] = useState(false);
  const active = Object.values(filters).some((value) => value.trim() !== "");
  const { entries, error, retry } = useCatalogSearch(active || interacted);
  const waiting = active && !entries;
  const matches = active && entries ? new Set(searchCatalog(entries, filters).map(({ slug }) => slug)) : undefined;
  const visible = waiting ? [] : visibleParts(parts, hideStubs, matches);

  const sync = useCallback((params: URLSearchParams) => {
    setFilters((current) => {
      const next = readFilters(params);
      return filterKeys.every((key) => current[key].trim() === next[key]) ? current : next;
    });
    setHideStubs(params.get("cited") === "1");
  }, []);

  function update(next: Filters, cited = hideStubs) {
    setFilters(next);
    setHideStubs(cited);
    const url = new URL(window.location.href);
    for (const key of filterKeys) {
      if (next[key].trim()) url.searchParams.set(key, next[key].trim());
      else url.searchParams.delete(key);
    }
    if (cited) url.searchParams.set("cited", "1");
    else url.searchParams.delete("cited");
    window.history.replaceState(null, "", url);
  }

  const count = visible.reduce(
    (total, part) => total + part.classes.reduce((subtotal, section) => subtotal + section.compounds.length, 0),
    0,
  );

  return (
    <div className="space-y-10">
      <Suspense><CatalogUrlState sync={sync} /></Suspense>
      <div className="flex flex-col gap-4 rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
        <div role="search" aria-label="Compound catalog filters">
          <label htmlFor="compound-search" className="block font-sans text-base font-semibold text-ink">
            Search compounds
          </label>
          <input
            id="compound-search"
            type="search"
            aria-controls="catalog-results"
            value={filters.q}
            onFocus={() => setInteracted(true)}
            onChange={(event) => update({ ...filters, q: event.target.value })}
            placeholder="Name, alias, sequence, category, or claim"
            className="mt-2 min-h-12 w-full rounded-lg border border-muted/60 bg-paper-raised px-3 font-sans text-base text-ink placeholder:text-muted"
          />
          <label className="mt-2 inline-flex min-h-11 items-center gap-2 font-sans text-sm text-ink">
            <input
              type="checkbox"
              checked={hideStubs}
              onChange={(event) => update(filters, event.target.checked)}
              aria-controls="catalog-results"
              className="h-4 w-4 shrink-0 accent-nitrogen"
            />
            <span>{process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "true" ? "Only entries with a named citation, including placeholders" : "Only entries with verified citations"}</span>
          </label>
        </div>
        <CatalogFilters filters={filters} update={(key, value) => update({ ...filters, [key]: value })} />
        <div className="flex flex-wrap items-center justify-between gap-2 font-sans text-sm">
          <p role="status" className="text-muted">
            {waiting ? (error ? "Search could not load." : "Loading catalog search…") : count === 0 ? "No matching compounds" : `${count} ${count === 1 ? "compound" : "compounds"}`}
          </p>
          {(active || hideStubs) && (
            <button type="button" onClick={() => update(emptyFilters, false)} className="min-h-11 font-semibold text-nitrogen underline">Clear filters</button>
          )}
        </div>
        {waiting && error && <button type="button" onClick={retry} className="min-h-11 self-start text-sm text-nitrogen underline">Retry</button>}
        {visible.length > 0 && (
          <nav aria-label="Catalog parts">
            <ul className="grid gap-2 sm:grid-cols-3">
              {visible.map((part) => {
                const count = part.classes.reduce(
                  (total, section) => total + section.compounds.length,
                  0,
                );
                return (
                  <li key={part.meta.id} className="max-w-full">
                    <a
                      href={`#${part.meta.id}`}
                      className="flex h-full flex-col justify-between gap-1 rounded-lg border border-rule bg-nitrogen-wash/50 px-3 py-2 font-sans text-sm font-semibold leading-snug text-ink transition-colors hover:border-nitrogen hover:bg-nitrogen-wash"
                    >
                      {part.meta.label}
                      <span className="font-sans text-sm font-normal text-muted tabular-nums">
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

      <div id="catalog-results" className="space-y-10">
        {waiting ? null : visible.length === 0 ? (
          <div className="rounded-xl border border-dashed border-rule px-4 py-5">
            <p className="font-sans text-base text-ink">No compounds match.</p>
            <button type="button" onClick={() => update(emptyFilters, false)} className="mt-3 min-h-11 font-sans text-sm font-semibold text-nitrogen underline">
              Reset filters
            </button>
          </div>
        ) : (
          visible.map((part) => (
            <div key={part.meta.id} className="space-y-8">
              <header>
                <h3
                  id={part.meta.id}
                  tabIndex={-1}
                  className="scroll-mt-24 font-serif text-3xl text-ink"
                >
                  {part.meta.label}
                </h3>
                <p className="mt-2 max-w-xl font-sans text-sm leading-relaxed text-muted">
                  {part.meta.description}
                </p>
              </header>
              {part.classes.map((section) => (
                <section
                  key={`${part.meta.id}-${section.meta.id}`}
                  aria-labelledby={`${part.meta.id}-${section.meta.id}`}
                >
                  <div className="flex items-baseline justify-between gap-4 border-b-2 border-ink pb-1.5">
                    <h4
                      id={`${part.meta.id}-${section.meta.id}`}
                      className="scroll-mt-24 font-serif text-2xl text-ink"
                    >
                      <Link href={section.href} className="underline decoration-rule underline-offset-4 hover:text-nitrogen">{section.meta.label}</Link>
                    </h4>
                    <p className="font-sans text-xs tracking-[0.12em] text-nitrogen uppercase">
                      {section.compounds.length}
                    </p>
                  </div>
                  <p className="mt-2 font-sans text-sm text-muted">
                    {section.meta.description}
                  </p>
                  <ul className="mt-2">
                    {section.compounds.map((compound) => {
                      const { tiers } = compound;
                      return (
                        <li key={compound.slug} className="flex items-center gap-1 border-b border-rule">
                          <Link
                            href={`/compounds/${compound.slug}`}
                            prefetch={false}
                            className="group grid min-w-0 flex-1 grid-cols-[1.5rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-0.5 rounded-md py-2 transition-colors sm:grid-cols-[1.5rem_minmax(0,1fr)_auto] sm:px-2 sm:hover:bg-nitrogen-wash"
                          >
                            <span className="translate-y-0.5 self-center">
                              <KindMark kind={compound.kind} />
                            </span>
                            <span className="min-w-0">
                              <span className="font-serif text-xl text-ink transition-colors group-hover:text-nitrogen">
                                {compound.name}
                              </span>
                              <span className="mt-0.5 block font-sans text-xs tracking-[0.12em] text-muted uppercase sm:hidden">
                                {MARKET_META[compound.market].label}
                              </span>
                            </span>
                            <span className="col-start-2 font-sans text-xs tracking-[0.12em] text-ink-soft uppercase sm:col-start-auto sm:text-right">
                              <span className="hidden sm:inline">
                                {MARKET_META[compound.market].label}
                                {" · "}
                              </span>
                              {tiers.length === 0 ? "Stub" : (
                                <>
                                  <span aria-hidden>{tiers.map((tier) => TIER_META[tier].short).join(" · ")}</span>
                                  <span className="sr-only">Evidence tiers: {tiers.map((tier) => TIER_META[tier].label).join(", ")}</span>
                                </>
                              )}
                            </span>
                          </Link>
                          <CompareButton slug={compound.slug} name={compound.name} compact />
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
