"use client";

import { useRef, useState, type ReactNode } from "react";
import { atlasBackbones, atlasFeatures, emptyAtlasFilters, filterAtlas, type AtlasIndexEntry } from "@/lib/atlas-filter";

type Entry = AtlasIndexEntry & { card: ReactNode };

const field = "mt-1 block min-h-11 w-full min-w-0 rounded-lg border border-rule bg-paper px-3 font-normal text-base text-ink";

export function AtlasDirectory({ entries }: { entries: Entry[] }) {
  const [filters, setFilters] = useState(emptyAtlasFilters);
  const input = useRef<HTMLInputElement>(null);
  const families = [...new Set(entries.map(entry => entry.family))];
  const results = filterAtlas(entries, filters);
  const active = Object.values(filters).some(Boolean);

  return (
    <>
      <div role="search" aria-label="Molecular atlas" className="mt-7 rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
        <div className="grid gap-4 text-sm font-semibold sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <label className="min-w-0">Search architecture
            <input ref={input} type="search" value={filters.query} placeholder="Compound, alias or structural feature"
              aria-controls="atlas-results" className={field}
              onChange={event => setFilters({ ...filters, query: event.target.value })} />
          </label>
          <label className="min-w-0">Molecular family
            <select value={filters.family} className={field} aria-controls="atlas-results"
              onChange={event => setFilters({ ...filters, family: event.target.value })}>
              <option value="">All families</option>
              {families.map(family => <option key={family}>{family}</option>)}
            </select>
          </label>
          <label className="min-w-0">Backbone
            <select value={filters.backbone} className={field} aria-controls="atlas-results"
              onChange={event => setFilters({ ...filters, backbone: event.target.value })}>
              <option value="">All backbones</option>
              {Object.entries(atlasBackbones).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <label className="min-w-0">Structural feature
            <select value={filters.feature} className={field} aria-controls="atlas-results"
              onChange={event => setFilters({ ...filters, feature: event.target.value })}>
              <option value="">All features</option>
              {Object.entries(atlasFeatures).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-2 flex min-h-11 flex-wrap items-center justify-between gap-x-4 text-sm">
          <p role="status" className="text-muted">{results.length} of {entries.length} illustrated records{!results.length && " · No matches."}</p>
          {active && <button type="button" className="min-h-11 font-semibold text-nitrogen underline underline-offset-4"
            onClick={() => { setFilters(emptyAtlasFilters); input.current?.focus(); }}>Clear filters</button>}
        </div>
      </div>
      <div id="atlas-results">
        {families.map(family => {
          const group = results.filter(entry => entry.family === family);
          if (!group.length) return null;
          return (
            <section key={family} className="mt-8">
              <h2 className="border-b border-rule pb-3 font-serif text-2xl">{family}</h2>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {group.map(entry => <li key={entry.slug} className="min-w-0">{entry.card}</li>)}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
