"use client";

import Link from "next/link";
import { useState } from "react";
import { comparisonRows, type Cell, type ComparisonProfile } from "@/lib/comparison-rows";
import { SourceNote } from "./SourceNote";

const control = "inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-nitrogen";

function CellContent({ cell }: { cell: Cell }) {
  return (
    <div className="[&+div]:mt-3 [&>span]:mt-1">
      {cell.heading && <p className="font-semibold">{cell.heading}</p>}
      <p className="[overflow-wrap:anywhere]">
        {cell.href
          ? <Link href={cell.href} prefetch={false} className="text-nitrogen underline underline-offset-4">{cell.text}</Link>
          : cell.text}
      </p>
      {cell.source && <SourceNote source={cell.source} label={cell.sourceLabel} />}
    </div>
  );
}

export function ComparisonTable({ profiles }: { profiles: ComparisonProfile[] }) {
  const [swapped, setSwapped] = useState(false);
  const [differencesOnly, setDifferencesOnly] = useState(false);
  const pair = profiles.length === 2;
  // Swapping moves columns only. The first record stays the residue baseline.
  const columns = profiles.map((_, index) => index);
  if (pair && swapped) columns.reverse();
  const all = comparisonRows(profiles);
  const rows = differencesOnly ? all.filter(row => row.differs) : all;

  return (
    <section id="attributes" aria-label="Compound attributes" className="mt-4 scroll-mt-24">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 className="font-serif text-2xl text-ink">Compound attributes</h2>
        <p role="status" className="text-sm text-muted tabular-nums">{rows.length} of {all.length} rows</p>
      </div>
      <p className="mt-1 text-sm text-muted">
        A tier names the type of source. The highest tier says nothing about how well a compound works.{" "}
        <Link href="/method#evidence-tiers" prefetch={false} className="text-nitrogen underline underline-offset-4">How to read the tiers</Link>
      </p>
      <div className="my-2 flex flex-wrap items-center gap-x-5">
        {pair && (
          <button type="button" aria-pressed={swapped} onClick={() => setSwapped(!swapped)} className={control + " hover:underline"}>
            <svg aria-hidden="true" className="size-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M2 6h16l-4-4m4 12H2l4 4" />
            </svg>
            Swap table columns
          </button>
        )}
        <label className={control}>
          <input type="checkbox" checked={differencesOnly} onChange={event => setDifferencesOnly(event.target.checked)}
            className="size-4 shrink-0 accent-nitrogen" />
          Show differences only
        </label>
      </div>
      {/* Explicit roles preserve table navigation when narrow screens use a grid. */}
      <table role="table" aria-label="Compound attributes" data-columns={profiles.length}
        className="attribute-table w-full table-fixed border-separate border-spacing-0 rounded-xl border border-rule bg-paper-raised text-left text-sm [overflow-wrap:anywhere]">
        <thead role="rowgroup" className="sticky top-[var(--sticky-header-offset,0px)] z-10 bg-paper-raised">
          <tr role="row">
            <th role="columnheader" scope="col" className="w-36 border-b-2 border-rule px-4 text-muted">Attribute</th>
            {columns.map(index => (
              <th key={profiles[index].slug} role="columnheader" scope="col" className="border-b-2 border-l border-rule px-2 font-serif text-base leading-tight font-normal sm:px-4 sm:text-xl">
                <Link href={`/compounds/${profiles[index].slug}`} prefetch={false}
                  className="inline-flex min-h-12 items-center py-2 text-nitrogen hover:underline">{profiles[index].name}</Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map(row => (
            <tr key={row.id} role="row" id={`attribute-${row.id}`} className="scroll-mt-44 align-top">
              <th role="rowheader" scope="row" className="bg-paper px-3 py-3 font-semibold text-ink sm:px-4">
                {row.label}
                {row.differs !== null && (
                  <span className={`mt-1 block text-xs ${row.differs ? "text-reference" : "font-normal text-muted"}`}>
                    {row.differs ? "Differs" : "Same"}
                  </span>
                )}
              </th>
              {columns.map(index => (
                <td key={profiles[index].slug} role="cell" className="border-l border-rule px-2 py-3 text-ink tabular-nums sm:px-4">
                  {!pair && <span aria-hidden="true" className="mb-1 hidden font-semibold text-nitrogen">{profiles[index].name}</span>}
                  {row.cells[index].map((cell, position) => <CellContent key={position} cell={cell} />)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
