"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { SharedMotifExplorer, type MotifComparison } from "./SharedMotifExplorer";
import { atlasBackbones, atlasFeatures, atlasTopologies, atlasProvenance, motifMatches, type AtlasFilters, type AtlasIndexEntry } from "@/lib/atlas-filter";

import { atlasSectionId, atlasViewHash, emptyAtlasView, filterAtlasView, parseAtlasView, type AtlasView } from "@/lib/atlas-view";

type Entry = AtlasIndexEntry & { name: string; card: ReactNode };

const viewEvent = "molecular-atlas-view-change";
function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  window.addEventListener(viewEvent, callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
    window.removeEventListener(viewEvent, callback);
  };
}
const getHash = () => window.location.hash;
const serverHash = () => "";

function writeView(view: AtlasView) {
  window.history.replaceState(window.history.state, "", atlasViewHash(view));
  window.dispatchEvent(new Event(viewEvent));
}

const field = "mt-1 block min-h-11 w-full min-w-0 rounded-lg border border-rule bg-paper px-3 font-normal text-base text-ink";

export function AtlasDirectory({ entries, directories, motifComparisons }: { entries: Entry[]; directories: ReactNode; motifComparisons: MotifComparison[] }) {
  const hash = useSyncExternalStore(subscribe, getHash, serverHash);
  const view = parseAtlasView(hash) ?? emptyAtlasView;
  const { filters, record } = view;
  const setFilters = (next: AtlasFilters) => writeView({ filters: next, record: next.query === filters.query ? record : "" });
  useEffect(() => {
    const scrollToView = () => {
      if (parseAtlasView(window.location.hash)) document.getElementById(atlasSectionId)?.scrollIntoView();
    };
    scrollToView();
    // Native links and back/forward scroll to the search; filter changes use replaceState without scrolling.
    window.addEventListener("hashchange", scrollToView);
    return () => window.removeEventListener("hashchange", scrollToView);
  }, []);
  const input = useRef<HTMLInputElement>(null);
  const families = [...new Set(entries.map(entry => entry.family))];
  const results = filterAtlasView(entries, view);
  const active = Boolean(record) || Object.values(filters).some(Boolean);
  const focusedName = entries.find(entry => entry.slug === record)?.name;

  return (
    <>
      <div id={atlasSectionId} role="search" aria-label="Molecular atlas" className="mt-7 scroll-mt-36 rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
        {record && <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3 text-sm">
          <p data-atlas-focused-record={record} className="font-semibold text-ink-soft">{focusedName ? "Focused record: " + focusedName : "Record not found"}</p>
          <button type="button" onClick={() => writeView({ ...view, record: "" })} className="min-h-11 text-nitrogen underline underline-offset-4">Remove record focus</button>
        </div>}
        <div className="grid gap-4 text-sm font-semibold sm:grid-cols-2 lg:grid-cols-3">
          <label className="min-w-0">Search architecture
            <input ref={input} type="search" maxLength={256} value={filters.query} placeholder="Name, annotation or registry ID" aria-describedby="atlas-identifier-help"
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
          <label className="min-w-0">Filed topology
            <select value={filters.topology} className={field} aria-controls="atlas-results"
              onChange={event => setFilters({ ...filters, topology: event.target.value })}>
              <option value="">All topologies</option>
              {Object.entries(atlasTopologies).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <label className="min-w-0">Structural provenance
            <select value={filters.provenance} className={field} aria-controls="atlas-results"
              onChange={event => setFilters({ ...filters, provenance: event.target.value })}>
              <option value="">All source types</option>
              {Object.entries(atlasProvenance).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
        </div>
        <p id="atlas-identifier-help" className="mt-3 text-xs leading-relaxed text-muted">Exact registry lookup: P01241, CID 56843331, UNII 839I73S42A or PDB 3LRI. Checked registry identifiers cover {entries.filter(entry => entry.registryIdentifiers?.length).length} of {entries.length} illustrated records. These are source references, not equivalence claims.</p>
        <label className="mt-4 block min-w-0 text-sm font-semibold">Exact residue motif
          <input type="search" value={filters.motif} maxLength={256} placeholder="e.g. C Y I or D-2-Nal L"
            autoCapitalize="none" spellCheck={false} aria-describedby="atlas-motif-help" aria-controls="atlas-results"
            className={field} onChange={event => setFilters({ ...filters, motif: event.target.value })} />
        </label>
        <p id="atlas-motif-help" className="mt-1 text-xs leading-relaxed text-muted">Space-separated residue tokens, matched exactly within one filed chain. Nonstandard residues retain their full notation; a documented head-to-tail ring can wrap around its starting position.</p>
        <p className="mt-2 text-xs leading-relaxed text-muted">No filed closure annotation does not establish a linear structure. Source type is not a quality or freshness ranking.</p>
        <div className="mt-2 flex min-h-11 flex-wrap items-center justify-between gap-x-4 text-sm">
          <p role="status" className="text-muted">{results.length} of {entries.length} illustrated records{!results.length && " · No matches."}</p>
          {active && <button type="button" className="min-h-11 font-semibold text-nitrogen underline underline-offset-4"
            onClick={() => { writeView(emptyAtlasView); input.current?.focus(); }}>Clear filters</button>}
        </div>
        {active && <p className="text-xs text-muted">Bookmark or share the address to restore this view.</p>}
      </div>
      <SharedMotifExplorer entries={entries} comparisons={motifComparisons} />
      {directories}
      <div id="atlas-results">
        {families.map(family => {
          const group = results.filter(entry => entry.family === family);
          if (!group.length) return null;
          return (
            <section key={family} className="mt-8">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-rule pb-3">
                <h2 className="font-serif text-2xl">{family}</h2>
                <span className="text-sm tabular-nums text-muted">{group.length} {group.length === 1 ? "record" : "records"}</span>
              </div>
              <ul className={record ? "mt-4 grid gap-4" : "mt-4 grid gap-4 md:grid-cols-2"}>
                {group.map(entry => {
                  const matches = filters.motif.trim() ? motifMatches(entry, filters.motif) : [];
                  return <li key={entry.slug} className="flex min-w-0 flex-col">
                    {matches.length > 0 && <div data-atlas-motif-match={entry.slug} className="mb-2 rounded-lg border border-rule bg-paper p-3 text-sm text-ink-soft">
                      <p className="font-semibold">{matches.length} exact motif {matches.length === 1 ? "match" : "matches"}</p>
                      <ul className="mt-1 space-y-1">
                        {matches.slice(0, 5).map(match => <li key={match.track + ":" + match.start}>{match.track} · {match.start === match.end ? "position " + match.start : "positions " + match.start + "–" + match.end}{match.wraps && " (across ring closure)"}</li>)}
                      </ul>
                      {matches.length > 5 && <p className="mt-1">+{matches.length - 5} more</p>}
                    </div>}
                    {entry.card}
                  </li>;
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
