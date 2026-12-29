"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { emptyAtlasView, atlasViewHash } from "@/lib/atlas-view";
import type { AtlasIndexEntry, MotifMatch } from "@/lib/atlas-filter";
import { motifLengths, sharedMotifs, motifOccurrences } from "@/lib/sequence-motifs";

type Entry = AtlasIndexEntry & { name: string };
export type MotifComparison = { first: string; second: string; pair: string };
const field = "mt-1 block min-h-11 w-full min-w-0 rounded-md border border-rule bg-paper px-3 text-sm text-ink";
const link = "text-nitrogen underline underline-offset-4";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nitrogen";

function motifHref(query: string, record = "") {
  return "/molecular-atlas" + atlasViewHash({ record, filters: { ...emptyAtlasView.filters, motif: query } });
}

function positionLabel(match: MotifMatch) {
  return match.track + " · " + match.start + "–" + match.end + (match.wraps ? " (across ring closure)" : "");
}
function Positions({ positions }: { positions: MotifMatch[] }) {
  return <div className="text-xs leading-relaxed text-ink-soft">
    <ul className="mt-1 space-y-1">{positions.slice(0, 4).map((position, i) => <li key={i}>{positionLabel(position)}</li>)}</ul>
    {positions.length > 4 && <details className="mt-1">
      <summary className="min-h-11 cursor-pointer py-3 font-semibold text-nitrogen">{positions.length - 4} additional occurrences</summary>
      <ul className="space-y-1">{positions.slice(4).map((position, i) => <li key={i}>{positionLabel(position)}</li>)}</ul>
    </details>}
  </div>;
}

function MotifExplorer({ entries, comparisons }: { entries: readonly Entry[]; comparisons: readonly MotifComparison[] }) {
  const sorted = useMemo(() => [...entries].sort((a, b) => a.name.localeCompare(b.name, "en")), [entries]);
  const [sourceSlug, setSourceSlug] = useState(() => sorted.find(entry => entry.slug === "hgh")?.slug ?? sorted[0]?.slug ?? "");
  const [chain, setChain] = useState(0);
  const [size, setSize] = useState(6);
  const [selected, setSelected] = useState("");
  const source = sorted.find(entry => entry.slug === sourceSlug);
  const motifs = useMemo(() => sharedMotifs(sorted, sourceSlug, chain, size), [sorted, sourceSlug, chain, size]);
  const active = motifs.find(motif => motif.query === selected) ?? motifs[0];
  const matches = useMemo(() => active ? motifOccurrences(sorted, active.query, sourceSlug) : [], [sorted, active, sourceSlug]);

  if (!source) return <p role="status">No illustrated backbones available.</p>;
  return <div className="mt-4 space-y-4" data-motif-explorer-loaded="">
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
      <label className="min-w-0 text-sm font-semibold">Reference compound
        <select value={sourceSlug} onChange={event => { setSourceSlug(event.target.value); setChain(0); setSelected(""); }} className={field}>
          {sorted.map(entry => <option key={entry.slug} value={entry.slug}>{entry.name}</option>)}
        </select>
      </label>
      <label className="min-w-0 text-sm font-semibold">Displayed chain
        <select value={chain} onChange={event => { setChain(Number(event.target.value)); setSelected(""); }} className={field}>
          {source.tracks.map((track, index) => <option key={index} value={index}>{track.name} ({track.residues.length} residues)</option>)}
        </select>
      </label>
      <label className="min-w-0 text-sm font-semibold">Window length
        <select value={size} onChange={event => { setSize(Number(event.target.value)); setSelected(""); }} className={field}>
          {motifLengths.map(length => <option key={length} value={length}>{length} residues</option>)}
        </select>
      </label>
    </div>
    <p className="text-sm text-muted" role="status">{motifs.length} distinct {size}-residue windows in this chain also occur in another illustrated record.</p>
    {active ? <>
      <label className="block text-sm font-semibold">Shared residue window
        <select value={active.query} onChange={event => setSelected(event.target.value)} className={field + " font-mono"}>
          {motifs.map(motif => <option key={motif.query} value={motif.query}>{motif.query} · {motif.otherRecords} other {motif.otherRecords === 1 ? "record" : "records"}</option>)}
        </select>
      </label>
      <p className="text-xs text-muted">Ordered by the number of other filed records containing the window, then by its first position in the reference chain. This is not a biological ranking.</p>
      <div className="rounded-lg border border-rule bg-paper p-4">
        <div aria-label="Selected residue tokens" className="flex flex-wrap gap-1.5">
          {active.query.split(" ").map((token, i) => <span key={i} className="rounded border border-rule bg-paper-raised px-2 py-1 font-mono text-sm font-semibold text-ink">{token}</span>)}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3">
          <p className="font-semibold text-ink">{source.name} · {active.positions.length} {active.positions.length === 1 ? "occurrence" : "occurrences"}</p>
          <Link href={"/compounds/" + source.slug + "#architecture"} prefetch={false} className={link + " inline-flex min-h-11 items-center text-sm"}>Reference backbone</Link>
        </div>
        <Positions positions={active.positions} />
        <p className="mt-3 border-t border-rule pt-3 text-sm text-ink-soft" role="status">{matches.length} other records contain this exact window.</p>
        <Link href={motifHref(active.query)} prefetch={false} className={link + " inline-flex min-h-11 items-center text-sm font-semibold"}>View all matching backbones in atlas →</Link>
      </div>
      <ul className="grid gap-2 sm:grid-cols-2" aria-label="Other records containing the selected motif">
        {matches.map(({ entry, positions }) => {
          const comparison = comparisons.find(pair => (pair.first === sourceSlug && pair.second === entry.slug) ||
            (pair.second === sourceSlug && pair.first === entry.slug));
          return <li key={entry.slug} className="min-w-0 rounded-md border border-rule bg-paper p-3">
            <h3 className="font-semibold text-ink [overflow-wrap:anywhere]">{entry.name}</h3>
            <p className="mt-1 text-xs text-muted">{entry.family} · {positions.length} {positions.length === 1 ? "occurrence" : "occurrences"}</p>
            <Positions positions={positions} />
            <div className="mt-1 flex flex-wrap gap-x-3">
              <Link href={motifHref(active.query, entry.slug)} prefetch={false} className={link + " inline-flex min-h-11 items-center text-sm"}>Show positions</Link>
              <Link href={"/compounds/" + entry.slug + "#architecture"} prefetch={false} className={link + " inline-flex min-h-11 items-center text-sm"}>Backbone source</Link>
              {comparison && <Link href={"/compare/" + comparison.pair + "#comparative-architecture"} prefetch={false} className={link + " inline-flex min-h-11 items-center text-sm"}>Filed comparison</Link>}
            </div>
          </li>;
        })}
      </ul>
    </> : <p className="rounded-md border border-rule bg-paper p-3 text-sm text-ink-soft">No shared window of this length is filed for this chain. Try a shorter length or a different chain.</p>}
    <p className="text-xs leading-relaxed text-muted">Positions are relative to each displayed chain, not necessarily the source precursor. Whole residue tokens are matched within a chain; only a filed head-to-tail ring permits wraparound. Shared windows do not establish conserved function, common ancestry, binding, chemical equivalence or clinical activity.</p>
  </div>;
}

export function SharedMotifExplorer({ entries, comparisons }: { entries: readonly Entry[]; comparisons: readonly MotifComparison[] }) {
  const [open, setOpen] = useState(false);
  return <section id="shared-motifs" aria-labelledby="shared-motifs-heading" className="mt-4 scroll-mt-36 rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
    <h2 id="shared-motifs-heading" className="font-serif text-xl text-ink">Shared residue motif explorer</h2>
    <p className="mt-1 text-sm text-ink-soft">Find exact sequence windows shared by filed backbones across the entire atlas, then inspect their chain positions.</p>
    <button type="button" data-motif-explorer-open="" aria-expanded={open} aria-controls="shared-motifs-panel" onClick={() => setOpen(value => !value)}
      className={"mt-3 min-h-11 rounded-md border border-rule bg-paper px-3 font-semibold text-sm text-nitrogen " + focus}>{open ? "Close motif explorer" : "Open motif explorer"}</button>
    <div id="shared-motifs-panel" hidden={!open}>{open && <MotifExplorer entries={entries} comparisons={comparisons} />}</div>
  </section>;
}
