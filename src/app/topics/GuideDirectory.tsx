"use client";

import { EmptyMark } from "@/components/Cited";
import { normalizeSearch } from "@/lib/search-text";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";

type Group = {
  area: string;
  entries: { title: string; question: string; path: string; terms: string }[];
};

// Keep the full directory in the static HTML while reading filters on the client.
function GuideUrlState({ sync }: { sync: (query: string, area: string) => void }) {
  const urlParams = useSearchParams();
  useEffect(() => {
    // Router transitions can lag behind typing. Read the latest history entry.
    const params = new URLSearchParams(window.location.search);
    sync(params.get("q") ?? "", params.get("area") ?? "");
  }, [urlParams, sync]);
  return null;
}

export function GuideDirectory({ groups, featuredPaths }: { groups: Group[]; featuredPaths?: string[] }) {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const sync = useCallback((query: string, area: string) => {
    setQuery(query);
    setArea(groups.some(group => group.area === area) ? area : "");
  }, [groups]);

  function update(query: string, area: string) {
    setQuery(query);
    setArea(area);
    const url = new URL(window.location.href);
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    if (area) url.searchParams.set("area", area);
    else url.searchParams.delete("area");
    window.history.replaceState(null, "", url);
  }

  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  const matches = groups.map(group => ({
    area: group.area,
    entries: group.entries.filter(entry => {
      if (!terms.length) return true;
      const text = normalizeSearch([entry.title, entry.question, entry.terms].join(" "));
      return terms.every(term => text.includes(term));
    }),
  })).filter(group => group.entries.length);
  const results = matches.filter(group => !area || group.area === area);
  const preview = featuredPaths && !terms.length && !area;
  const visible = new Set(preview ? featuredPaths : results.flatMap(group => group.entries.map(entry => entry.path)));
  const count = visible.size;
  const Heading = featuredPaths ? "h3" : "h2";
  const field = "mt-1 block min-h-11 w-full min-w-0 rounded-lg border border-rule bg-paper px-3 text-base font-normal text-ink";

  return (
    <>
      <Suspense><GuideUrlState sync={sync} /></Suspense>
      <div role="search" aria-label="Evidence guides" className="mt-6 rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
        <div className="grid gap-4 text-sm font-semibold sm:grid-cols-[1.5fr_1fr]">
          <label className="min-w-0">
            Search guides
            <input type="search" ref={input} value={query} onChange={event => update(event.target.value, area)}
              aria-controls="guide-results" placeholder="Question, compound or alias" className={field} />
          </label>
          <label className="min-w-0">
            Research area
            <select className={field} value={area} onChange={event => update(query, event.target.value)} aria-controls="guide-results">
              <option value="">All research areas</option>
              {groups.map(group => <option key={group.area}>{group.area}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-2 flex min-h-11 items-center justify-between gap-3 text-sm">
          <p role="status" className="text-muted">
            {!count && <EmptyMark />}
            {preview ? `${count} featured guides` : count ? count + (count === 1 ? " guide" : " guides") : "No matching guides. Try a different search or clear the filters."}
          </p>
          {(query || area) && (
            <button type="button" className="min-h-11 shrink-0 font-semibold text-nitrogen underline underline-offset-4"
              onClick={() => { update("", ""); input.current?.focus(); }}>
              Clear filters
            </button>
          )}
        </div>
        {!count && area && matches.length > 0 && (
          <button type="button" className="min-h-11 text-left text-sm font-semibold text-nitrogen underline underline-offset-4"
            onClick={() => { update(query, ""); input.current?.focus(); }}>
            Search all research areas ({matches.reduce((sum, group) => sum + group.entries.length, 0)})
          </button>
        )}
      </div>
      <div id="guide-results">
        {(featuredPaths ? groups : results).map(group => (
          <section key={group.area} hidden={!group.entries.some(entry => visible.has(entry.path))} className={featuredPaths ? "mt-5" : "mt-8"}>
            <Heading className="border-b border-rule pb-3 font-serif text-2xl text-ink">{group.area}</Heading>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {group.entries.map(entry => (
                <li key={entry.path} hidden={!visible.has(entry.path)} className="border-b border-rule">
                  <Link href={entry.path} prefetch={false} className="group block min-h-11 py-4">
                    <span className="font-semibold text-nitrogen underline-offset-4 group-hover:underline">{entry.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{entry.question}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
