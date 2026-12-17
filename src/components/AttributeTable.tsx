"use client";

import { Cited } from "@/components/Cited";
import { useState, type ReactNode } from "react";

type Cells = Record<"a" | "b", ReactNode>;

export function AttributeTable({ names, rows }: {
  names: Cells;
  rows: (Cells & { label: string })[];
}) {
  const [swapped, setSwapped] = useState(false);
  const columns = swapped ? ["b", "a"] as const : ["a", "b"] as const;
  return (
    <div className="mt-4">
      <button type="button" aria-pressed={swapped} onClick={() => setSwapped(!swapped)}
        className="min-h-11 text-sm font-semibold text-nitrogen hover:underline">
        Swap table columns ⇄
      </button>
      <div className="overflow-x-auto rounded-xl border border-rule bg-paper-raised">
        <table aria-label="Compound attributes" className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-rule">
              <th scope="col" className="sticky left-0 z-[1] bg-paper-raised px-4 py-3 font-semibold text-muted">
                Attribute
              </th>
              {columns.map(key => (
                <th key={key} scope="col" className="px-4 py-3 font-serif text-lg text-ink"><Cited>{names[key]}</Cited></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-rule last:border-b-0">
                <th scope="row" className="sticky left-0 z-[1] bg-paper-raised px-4 py-3 text-left font-medium whitespace-nowrap text-muted">
                  {row.label}
                </th>
                {columns.map(key => <td key={key} className="px-4 py-3 text-ink">{row[key]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
