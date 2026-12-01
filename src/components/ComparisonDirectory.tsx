"use client";

import Link from "next/link";
import { useState } from "react";

type Group = {
  id: string;
  label: string;
  description: string;
  entries: { slugs: string; first: string; second: string }[];
};

export function ComparisonDirectory({ groups }: { groups: Group[] }) {
  const [query, setQuery] = useState("");
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filtering = terms.length > 0;
  const visible = filtering ? groups.map((group) => ({
    ...group,
    entries: group.entries.filter(({ first, second }) => {
      const names = `${first} ${second}`.toLowerCase();
      return terms.every((term) => names.includes(term));
    }),
  })).filter(({ entries }) => entries.length > 0) : groups;
  const total = visible.reduce((sum, { entries }) => sum + entries.length, 0);

  return (
    <section className="mt-10 max-w-4xl border-t border-rule pt-6" aria-labelledby="browse-pairs">
      <h2 id="browse-pairs" className="mb-4 font-serif text-3xl text-ink">Browse comparisons by molecular class</h2>
      <div className="mb-4 flex flex-wrap items-end gap-3 font-sans noscript-hide">
        <label className="grid w-full max-w-sm gap-1 text-sm font-semibold text-ink">
          Filter pairs by compound name
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
            className="min-h-11 rounded-md border border-muted bg-paper px-3 font-normal" />
        </label>
        <span role="status" className="text-sm text-muted">{total} {total === 1 ? "pair" : "pairs"}</span>
      </div>
      {visible.map(({ id, label, description, entries }) => (
        <details key={`${id}-${filtering}`} open={filtering || undefined} className="border-b border-rule">
          <summary className="cursor-pointer py-3 font-serif text-xl text-ink">
            {label} <span className="ml-2 font-sans text-sm text-muted">{entries.length} {entries.length === 1 ? "pair" : "pairs"}</span>
          </summary>
          <p className="mb-2 text-sm text-muted">{description}</p>
          <ul className="grid pb-4 sm:grid-cols-2 sm:gap-x-6">
            {entries.map(({ first, second, slugs }) => (
              <li key={slugs}>
                <Link href={`/compare/${slugs}`} prefetch={false} className="inline-flex min-h-11 items-center text-nitrogen underline underline-offset-4">
                  {first} vs {second}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </section>
  );
}
