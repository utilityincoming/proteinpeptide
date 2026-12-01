"use client";

import Link from "next/link";
import { useState } from "react";
import type { classRow } from "@/lib/class-hubs";

type Row = ReturnType<typeof classRow>;
export function ClassTable({ rows }: { rows: Row[] }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("name");
  const visible = rows
    .filter((r) =>
      [
        r.name,
        r.part,
        r.market,
        r.tiers.join(", ") || "None",
        r.verified ? "Monograph" : "Identity only",
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    )
    .sort(
      (a, b) =>
        (sort === "count"
          ? (a.count ?? Infinity) - (b.count ?? Infinity)
          : 0) || a.name.localeCompare(b.name, "en"),
    );
  return (
    <section aria-label="Class records" className="mt-8">
      <div className="mb-3 flex flex-wrap items-center gap-4 text-sm noscript-hide">
        <label>
          Filter records{" "}
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-h-11 rounded border border-rule bg-paper px-2"
          />
        </label>
        <label>
          Sort by{" "}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="min-h-11 rounded border border-rule bg-paper px-2"
          >
            <option value="name">Name</option>
            <option value="count">Residue count</option>
          </select>
        </label>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left font-sans text-sm">
          <caption className="sr-only">
            Compound records in this molecular class
          </caption>
          <thead>
            <tr>
              {[
                "Compound",
                "Residues",
                "Filing category",
                "Regulatory status",
                "Evidence tiers",
                "Record status",
              ].map((h) => (
                <th scope="col" className="border-b border-rule p-3" key={h}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((r) => (
              <tr key={r.slug} className="border-b border-rule">
                <th scope="row" className="p-3">
                  {r.verified ? (
                    <Link
                      href={`/compounds/${r.slug}`}
                      className="text-nitrogen underline"
                    >
                      {r.name}
                    </Link>
                  ) : (
                    r.name
                  )}
                </th>
                {[
                  r.count ?? "Not recorded",
                  r.part,
                  r.market,
                  r.tiers.join(", ") || "None",
                  r.verified ? "Monograph" : "Identity only",
                ].map((v, i) => (
                  <td key={i} className="p-3">
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!visible.length && <p role="status">No matching records.</p>}
    </section>
  );
}
