"use client";

import { memo, useEffect, useMemo, useRef, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import { SharedMotifExplorer, type MotifComparison } from "./SharedMotifExplorer";
import { AtlasWorkspace, type WorkspaceContents } from "./AtlasWorkspace";
import { parseWorkspaceView, workspaceHref, type WorkspaceSection } from "@/lib/atlas-workspace";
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

export function AtlasDirectory({ entries, panels, motifComparisons }: { entries: Entry[]; panels: Omit<WorkspaceContents, "shared-motifs">; motifComparisons: MotifComparison[] }) {
  const hash = useSyncExternalStore(subscribe, getHash, serverHash);
  const workspace = parseWorkspaceView(hash);
  // Canonical filter key stays unchanged while moving between workspace sections.
  const viewKey = atlasViewHash(workspace?.view ?? emptyAtlasView);
  const view = useMemo(() => parseAtlasView(viewKey) ?? emptyAtlasView, [viewKey]);
  const { filters, record } = view;
  const setFilters = (next: AtlasFilters) => writeView({ filters: next, record: next.query === filters.query ? record : "" });
  function selectPanel(target: WorkspaceSection, focusTarget?: string) {
    const href = workspaceHref(target, view);
    if (window.location.hash !== href) {
      window.history.pushState(window.history.state, "", href);
      window.dispatchEvent(new Event(viewEvent));
    }
    if (focusTarget) requestAnimationFrame(() => {
      const destination = document.getElementById(focusTarget);
      if (destination) {
        destination.focus({ preventScroll: true });
        destination.scrollIntoView({ block: "start" });
      }
    });
  }
  function navigate(event: MouseEvent<HTMLAnchorElement>, target: WorkspaceSection) {
    if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    selectPanel(target, target);
  }
  useEffect(() => {
    let frame = 0;
    const scrollToView = () => {
      cancelAnimationFrame(frame);
      const target = parseWorkspaceView(window.location.hash)?.section;
      if (target) frame = requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView());
    };
    scrollToView();
    // Anchor navigation and history restore the target after the panel layout changes.
    // Filter edits and summary toggles dispatch only the local view event, without scrolling.
    window.addEventListener("hashchange", scrollToView);
    window.addEventListener("popstate", scrollToView);
    return () => {
      window.removeEventListener("hashchange", scrollToView);
      window.removeEventListener("popstate", scrollToView);
      cancelAnimationFrame(frame);
    };
  }, []);
  const input = useRef<HTMLInputElement>(null);
  const families = useMemo(() => [...new Set(entries.map(entry => entry.family))], [entries]);
  const results = useMemo(() => filterAtlasView(entries, view), [entries, view]);
  const active = Boolean(record) || Object.values(filters).some(Boolean);
  const focusedName = entries.find(entry => entry.slug === record)?.name;
  const advancedCount = [filters.family, filters.backbone, filters.feature, filters.topology, filters.provenance].filter(Boolean).length;

  return (
    <>
      <AtlasWorkspace contents={{ ...panels, "shared-motifs": <SharedMotifExplorer entries={entries} comparisons={motifComparisons} /> }}
        section={workspace?.section} view={view} onSelect={selectPanel} onNavigate={navigate} />
      <div id={atlasSectionId} tabIndex={-1} role="search" aria-label="Molecular atlas" className="mt-7 scroll-mt-36 rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
        {record && <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3 text-sm">
          <p data-atlas-focused-record={record} className="font-semibold text-ink-soft">{focusedName ? "Focused record: " + focusedName : "Record not found"}</p>
          <button type="button" onClick={() => writeView({ ...view, record: "" })} className="min-h-11 text-nitrogen underline underline-offset-4">Remove record focus</button>
        </div>}
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h2 className="font-serif text-xl text-ink">Search illustrated backbones</h2>
          <a href={workspaceHref("atlas-workspace", view)} onClick={event => navigate(event, "atlas-workspace")} className="inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">Workspace ↑</a>
        </div>
        <div className="mt-2 grid gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <label className="block text-sm font-semibold">Name, annotation or registry ID
              <input ref={input} type="search" maxLength={256} value={filters.query} placeholder="e.g. insulin or P01241" aria-describedby="atlas-identifier-help"
                aria-controls="atlas-results" className={field} onChange={event => setFilters({ ...filters, query: event.target.value })} />
            </label>
            <p id="atlas-identifier-help" className="mt-1 text-xs leading-relaxed text-muted">Exact registry lookup: P01241, CID 56843331, UNII 839I73S42A or PDB 3LRI. Checked registry identifiers cover {entries.filter(entry => entry.registryIdentifiers?.length).length} of {entries.length} illustrated records. These are source references, not equivalence claims.</p>
          </div>
          <div className="min-w-0">
            <label className="block text-sm font-semibold">Exact residue motif
              <input type="search" value={filters.motif} maxLength={256} placeholder="e.g. C Y I or D-2-Nal L" autoCapitalize="none" spellCheck={false} aria-describedby="atlas-motif-help"
                aria-controls="atlas-results" className={field} onChange={event => setFilters({ ...filters, motif: event.target.value })} />
            </label>
            <p id="atlas-motif-help" className="mt-1 text-xs leading-relaxed text-muted">Space-separated residue tokens, matched exactly within one filed chain. Nonstandard residues retain their full notation; a documented head-to-tail ring can wrap around its starting position.</p>
          </div>
        </div>
        <details open={advancedCount > 0 || undefined} className="mt-3 border-y border-rule">
          <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-nitrogen">Advanced filters{advancedCount ? " (" + advancedCount + " active)" : ""}</summary>
          <div className="grid gap-4 pb-4 text-sm font-semibold sm:grid-cols-2 lg:grid-cols-3">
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
        </details>
        <p className="mt-2 text-xs leading-relaxed text-muted">No filed closure annotation does not establish a linear structure. Source type is not a quality or freshness ranking.</p>
        <div className="mt-2 flex min-h-11 flex-wrap items-center justify-between gap-x-4 text-sm">
          <p role="status" className="text-muted">{results.length} of {entries.length} illustrated records{!results.length && " · No matches."}</p>
          <div className="flex flex-wrap gap-x-4">
            {active && <button type="button" className="min-h-11 font-semibold text-nitrogen underline underline-offset-4"
              onClick={() => { writeView(emptyAtlasView); input.current?.focus(); }}>Clear filters</button>}
            <a href={workspaceHref("atlas-results", view)} onClick={event => navigate(event, "atlas-results")} className="inline-flex min-h-11 items-center font-semibold text-nitrogen underline underline-offset-4">Jump to results ↓</a>
          </div>
        </div>
        {active && <p className="text-xs text-muted">Bookmark or share the address to restore this view.</p>}
      </div>
      <AtlasResults families={families} results={results} view={view} />
    </>
  );
}

const AtlasResults = memo(function AtlasResults({ families, results, view }: {
  families: string[]; results: Entry[]; view: AtlasView;
}) {
  const { filters, record } = view;
  return (
      <div id="atlas-results" tabIndex={-1} aria-label="Illustrated backbone results" role="region" className="scroll-mt-36">
        {results.length === 0 && <p className="mt-4 rounded-md border border-rule bg-paper-raised p-4 text-sm text-ink-soft">No illustrated records match this view. Try changing a filter or clearing the search.</p>}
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
  );
});
