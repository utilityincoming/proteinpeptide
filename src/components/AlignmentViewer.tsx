"use client";

import { useId, useMemo, useState, type KeyboardEvent } from "react";
import {
  alignChains,
  summarizeAlignment,
  type AlignmentColumn,
  type Chain,
  type ColumnKind,
} from "@/lib/sequence-alignment";

const KIND_STYLE: Record<ColumnKind, string> = {
  match: "text-ink-soft",
  substitution: "bg-amber-100 font-bold text-amber-900",
  insertion: "bg-emerald-100 font-bold text-emerald-900",
  deletion: "bg-rose-100 font-bold text-rose-900",
  boundary: "text-muted",
};

const KIND_LABEL: Record<ColumnKind, string> = {
  match: "Match",
  substitution: "Substitution",
  insertion: "Insertion (second only)",
  deletion: "Deletion (first only)",
  boundary: "Chain boundary",
};

function describe(column: AlignmentColumn, index: number, nameA: string, nameB: string) {
  if (column.kind === "boundary") return `Column ${index + 1}: chain boundary. Next: ${nameA} ${column.chainA}, ${nameB} ${column.chainB}.`;
  const side = (name: string, chain: string, residue: string, pos?: number) =>
    pos === undefined ? `${name} has a gap` : `${name} ${chain} ${residue}${pos}`;
  return `Column ${index + 1}: ${KIND_LABEL[column.kind]}. ${side(nameA, column.chainA, column.a, column.posA)}; ${side(nameB, column.chainB, column.b, column.posB)}.`;
}

/**
 * Pairwise residue alignment. Arrow keys move between columns, Home/End jump
 * to the ends, and N / Shift+N jump to the next or previous difference.
 */
export function AlignmentViewer({ nameA, nameB, chainsA, chainsB }: {
  nameA: string;
  nameB: string;
  chainsA: Chain[];
  chainsB: Chain[];
}) {
  const columns = useMemo(() => alignChains(chainsA, chainsB), [chainsA, chainsB]);
  const summary = useMemo(() => summarizeAlignment(columns), [columns]);
  const [active, setActive] = useState(0);
  const [differencesOnly, setDifferencesOnly] = useState(false);
  const id = useId();

  const shown = columns
    .map((column, index) => ({ column, index }))
    .filter(({ column }) => !differencesOnly || column.kind !== "match");
  const position = Math.max(0, shown.findIndex(({ index }) => index === active));
  const current = shown[position];

  function move(next: number) {
    const clamped = Math.min(shown.length - 1, Math.max(0, next));
    if (shown[clamped]) setActive(shown[clamped].index);
  }

  function jumpDifference(direction: 1 | -1) {
    for (let step = position + direction; step >= 0 && step < shown.length; step += direction) {
      const kind = shown[step].column.kind;
      if (kind !== "match" && kind !== "boundary") return move(step);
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

  if (!columns.length) return null;

  return (
    <section aria-labelledby={`${id}-title`} className="mt-8 rounded-xl border border-rule bg-paper-raised p-4">
      <h2 id={`${id}-title`} className="font-serif text-2xl text-ink">Residue alignment</h2>
      <p className="mt-1 font-sans text-sm text-muted">
        Global alignment (match +2, mismatch −1, gap −2), chain by chain in recorded order. Each chain starts a new alignment. Sequence identity excludes chemical attachments and cannot establish equivalent biological effects.
      </p>
      <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-sans text-sm">
        <div><dt className="inline text-muted">Identity </dt><dd className="inline font-semibold">{summary.identity}%</dd></div>
        {(["match", "substitution", "insertion", "deletion"] as const).map((kind) => (
          <div key={kind}>
            <dt className="inline text-muted"><span className={`rounded px-1 ${KIND_STYLE[kind]}`}>{KIND_LABEL[kind]}</span> </dt>
            <dd className="inline font-semibold">{summary[kind]}</dd>
          </div>
        ))}
      </dl>
      <label className="mt-3 flex min-h-11 items-center gap-2 font-sans text-sm">
        <input type="checkbox" className="size-5" checked={differencesOnly} onChange={(event) => setDifferencesOnly(event.target.checked)} />
        Show differences and boundaries only
      </label>
      <p id={`${id}-help`} className="font-sans text-xs text-muted">
        Focus the alignment, then use ← → to move, Home/End for the ends, N / Shift+N for the next or previous difference.
      </p>
      <div
        role="listbox"
        tabIndex={0}
        aria-label={`Alignment of ${nameA} and ${nameB}`}
        aria-describedby={`${id}-help`}
        aria-activedescendant={current ? `${id}-col-${current.index}` : undefined}
        onKeyDown={onKeyDown}
        className="mt-2 flex flex-wrap gap-y-3 overflow-x-auto rounded-md border border-rule p-2 font-mono text-xs focus:outline-2 focus:outline-nitrogen"
      >
        {shown.map(({ column, index }) => (
          <div
            key={index}
            id={`${id}-col-${index}`}
            role="option"
            aria-selected={index === active}
            aria-label={describe(column, index, nameA, nameB)}
            onClick={() => setActive(index)}
            className={`flex w-[1.35em] cursor-pointer flex-col items-center leading-5 ${column.kind === "boundary" ? "mx-1 border-x-2 border-muted" : ""} ${index === active ? "outline-2 outline-nitrogen" : ""}`}
          >
            <span className={KIND_STYLE[column.kind]}>{column.a}</span>
            <span className={KIND_STYLE[column.kind]}>{column.b}</span>
          </div>
        ))}
      </div>
      <p aria-live="polite" className="mt-2 min-h-10 font-sans text-sm text-ink">
        {current && describe(current.column, current.index, nameA, nameB)}
      </p>
      <p className="font-sans text-xs text-muted">Top row: {nameA}. Bottom row: {nameB}.</p>
    </section>
  );
}
