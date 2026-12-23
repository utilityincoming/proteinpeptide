"use client";

import { Cited } from "@/components/Cited";
import Link from "next/link";
import { useState } from "react";
import { comparisonRows, type Cell, type ComparisonProfile } from "@/lib/comparison-rows";
import { SourceNote } from "./SourceNote";

const control = "inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-nitrogen";

function CellContent({ cell }: { cell: Cell }) {
  return (
    <div className="not-first:mt-3">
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
      <div className="flex flex-wrap items-center gap-x-6">
        {pair && (
          <button type="button" aria-pressed={swapped} onClick={() => setSwapped(!swapped)} className={control + " hover:underline"}>
            Swap table columns ⇄
          </button>
        )}
        <label className={control}>
          <input type="checkbox" checked={differencesOnly} onChange={event => setDifferencesOnly(event.target.checked)}
            className="size-4 shrink-0 accent-nitrogen" />
          Show differences only
        </label>
        <p role="status" className="text-sm text-muted">{rows.length} of {all.length} rows</p>
      </div>
      <div className="overflow-x-auto rounded-xl border border-rule bg-paper-raised">
        <table aria-label="Compound attributes" className="w-full border-collapse sm:min-w-[36rem] text-left text-sm">
          <thead>
            <tr className="border-b border-rule">
              <th scope="col" className="sticky left-0 z-[1] bg-paper-raised px-2 py-3 font-semibold sm:px-4 text-muted">Attribute</th>
              {columns.map(index => (
                <th key={profiles[index].slug} scope="col" className="min-w-32 px-2 py-3 font-serif text-base text-ink sm:min-w-44 sm:px-4 sm:text-lg">
                  <Cited>
                    <Link href={`/compounds/${profiles[index].slug}`} prefetch={false}
                      className="underline decoration-rule underline-offset-2 hover:text-nitrogen">{profiles[index].name}</Link>
                  </Cited>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <tr key={row.id} id={`attribute-${row.id}`} className="scroll-mt-24 border-b border-rule align-top last:border-b-0">
                <th scope="row" className="sticky left-0 z-[1] w-22 bg-paper-raised px-2 py-3 text-left text-xs font-medium text-muted sm:w-36 sm:px-4 sm:text-sm">
                  {row.label}
                  {row.differs !== null && (
                    <span className={`mt-1 block text-xs font-normal ${row.differs ? "text-reference" : ""}`}>
                      {row.differs ? "Differs" : "Same"}
                    </span>
                  )}
                </th>
                {columns.map(index => (
                  <td key={profiles[index].slug} className="px-2 py-3 text-ink sm:px-4">
                    {row.cells[index].map((cell, position) => <CellContent key={position} cell={cell} />)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-sm text-muted">
        A tier names the type of source. The highest tier says nothing about how well a compound works.{" "}
        <Link href="/method#evidence-tiers" prefetch={false} className="text-nitrogen underline underline-offset-4">How to read the tiers</Link>
      </p>
    </section>
  );
}
