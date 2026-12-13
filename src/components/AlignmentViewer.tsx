"use client";

import { useEffect, useId, useState, type KeyboardEvent } from "react";
import { alignTracks, summarizeTracks, type MultiColumn, type RowKind, type Track } from "@/lib/sequence-alignment";

const KIND_STYLE: Record<RowKind | "reference" | "boundary", string> = {
  match: "text-ink-soft",
  none: "text-muted",
  substitution: "bg-amber-100 font-bold text-amber-900",
  insertion: "bg-emerald-100 font-bold text-emerald-900",
  deletion: "bg-rose-100 font-bold text-rose-900",
  reference: "font-bold text-nitrogen",
  boundary: "text-muted",
};

const KIND_LABEL: Record<RowKind, string> = {
  match: "Match",
  none: "Gap in both",
  substitution: "Substitution",
  insertion: "Insertion (not in reference)",
  deletion: "Deletion (reference only)",
};

const MAX_TRACKS = 4;

function describe(column: MultiColumn, index: number, tracks: Track[]) {
  if (column.kind === "boundary") {
    return `Column ${index + 1}: chain boundary. Next chains: ${tracks.map(({ name }, track) => `${name} ${column.chains[track]}`).join("; ")}.`;
  }
  const parts = tracks.map(({ name }, track) => {
    const residue = column.residues[track];
    const where = residue === "-" ? "gap" : `${column.chains[track]} ${residue}${column.positions[track]}`;
    return track === 0 ? `${name} (reference) ${where}` : `${name} ${where}, ${KIND_LABEL[column.kinds[track]].toLowerCase()}`;
  });
  return `Column ${index + 1}: ${column.conserved ? "conserved" : "differs"}. ${parts.join("; ")}.`;
}

/**
 * Residue alignment of two to four compounds against the first.
 * Arrow keys move between columns, Home/End jump to the ends, and
 * N / Shift+N jump to the next or previous column that differs.
 */
export function AlignmentViewer({ tracks: input }: { tracks: Track[] }) {
  const tracks = input.slice(0, MAX_TRACKS);
  // Sequences are at most a few hundred residues; recomputing is cheaper than memo bookkeeping.
  const columns = alignTracks(tracks);
  const summaries = summarizeTracks(columns, tracks.length);
  const [active, setActive] = useState(0);
  const [differencesOnly, setDifferencesOnly] = useState(false);
  const id = useId();

  useEffect(() => {
    document.getElementById(`${id}-col-${active}`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [active, id]);

  const shown = columns
    .map((column, index) => ({ column, index }))
    .filter(({ column }) => !differencesOnly || column.kind === "boundary" || !column.conserved);
  const position = Math.max(0, shown.findIndex(({ index }) => index === active));
  const current = shown[position];
  const conserved = columns.filter((column) => column.kind === "aligned" && column.conserved).length;
  const aligned = columns.filter((column) => column.kind === "aligned").length;

  function move(next: number) {
    const clamped = Math.min(shown.length - 1, Math.max(0, next));
    if (shown[clamped]) setActive(shown[clamped].index);
  }

  function jumpDifference(direction: 1 | -1) {
    for (let step = position + direction; step >= 0 && step < shown.length; step += direction) {
      const { column } = shown[step];
      if (column.kind === "aligned" && !column.conserved) return move(step);
    }
  }

  function onKeyDown(event: KeyboardEvent) {
    const actions: Record<string, () => void> = {
      ArrowRight: () => move(position + 1),
      ArrowLeft: () => move(position - 1),
      Home: () => move(0),
      End: () => move(shown.length - 1),
      n: () => jumpDifference(1),
      N: () => jumpDifference(-1),
    };
    const action = actions[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  }

  if (tracks.length < 2 || !columns.length) return null;
  const reference = tracks[0].name;

  return (
    <section aria-labelledby={`${id}-title`} className="mt-8 rounded-xl border border-rule bg-paper-raised p-4">
      <h2 id={`${id}-title`} className="font-serif text-2xl text-ink">Residue alignment</h2>
      <p className="mt-1 font-sans text-sm text-muted">
        Each compound is aligned to {reference} (the reference) with a global alignment (match +2, mismatch −1, gap −2), chain by chain in recorded order.
        Chains are never aligned across a boundary. {conserved} of {aligned} columns are conserved across all {tracks.length}.
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[30rem] border-collapse text-left font-sans text-sm">
          <caption className="sr-only">Alignment counts against {reference}</caption>
          <thead>
            <tr className="border-b border-rule text-muted">
              <th scope="col" className="py-1 pr-3 font-medium">Compound</th>
              <th scope="col" className="py-1 pr-3 font-medium">Identity</th>
              {(["substitution", "insertion", "deletion"] as const).map((kind) => (
                <th key={kind} scope="col" className="py-1 pr-3 font-medium"><span className={`rounded px-1 ${KIND_STYLE[kind]}`}>{KIND_LABEL[kind]}</span></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tracks.map(({ name }, track) => (
              <tr key={name} className="border-b border-rule last:border-b-0">
                <th scope="row" className="py-1 pr-3 font-semibold text-ink">{name}{track === 0 && <span className="font-normal text-muted"> · reference</span>}</th>
                {track === 0 ? <td colSpan={4} className="py-1 text-muted">Baseline</td> : (
                  <>
                    <td className="py-1 pr-3 font-semibold">{summaries[track].identity}%</td>
                    <td className="py-1 pr-3">{summaries[track].substitution}</td>
                    <td className="py-1 pr-3">{summaries[track].insertion}</td>
                    <td className="py-1 pr-3">{summaries[track].deletion}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <label className="mt-3 flex min-h-11 items-center gap-2 font-sans text-sm">
        <input type="checkbox" className="size-5" checked={differencesOnly} onChange={(event) => setDifferencesOnly(event.target.checked)} />
        Show differing columns and boundaries only
      </label>
      <p id={`${id}-help`} className="font-sans text-xs text-muted">
        Focus the alignment, then use ← → to move, Home/End for the ends, N / Shift+N for the next or previous differing column.
      </p>
      <div className="mt-2 flex gap-2 rounded-md border border-rule p-2">
        <ol aria-hidden className="shrink-0 font-sans text-xs leading-5 text-muted">
          {tracks.map(({ name }) => <li key={name} className="max-w-[9rem] truncate">{name}</li>)}
        </ol>
        <div
          role="listbox"
          tabIndex={0}
          aria-label={`Alignment of ${tracks.map(({ name }) => name).join(", ")}`}
          aria-describedby={`${id}-help`}
          aria-activedescendant={current ? `${id}-col-${current.index}` : undefined}
          onKeyDown={onKeyDown}
          className="flex min-w-0 overflow-x-auto pb-1 font-mono text-xs focus:outline-2 focus:outline-nitrogen"
        >
          {shown.map(({ column, index }) => (
            <div
              key={index}
              id={`${id}-col-${index}`}
              role="option"
              aria-selected={index === active}
              aria-label={describe(column, index, tracks)}
              onClick={() => setActive(index)}
              className={`flex w-[1.35em] cursor-pointer flex-col items-center leading-5 ${column.kind === "boundary" ? "mx-1 border-x-2 border-muted" : ""} ${index === active ? "outline-2 outline-nitrogen" : ""}`}
            >
              {tracks.map((_, track) => column.kind === "boundary"
                ? <span key={track} className={KIND_STYLE.boundary}>|</span>
                : (
                  <span key={track} className={track === 0 ? (column.conserved ? KIND_STYLE.match : KIND_STYLE.reference) : KIND_STYLE[column.kinds[track]]}>
                    {column.residues[track]}
                  </span>
                ))}
            </div>
          ))}
        </div>
      </div>
      <p aria-live="polite" className="mt-2 min-h-10 font-sans text-sm text-ink">
        {current && describe(current.column, current.index, tracks)}
      </p>
    </section>
  );
}
