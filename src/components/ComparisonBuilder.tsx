"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { normalizeSearch } from "@/lib/search-text";
import { comparisonHref, useComparison } from "./ComparisonState";

export type Option = { slug: string; name: string; aliases: string[] };

const starters = [
  ["Insulin & lispro", "insulin", "insulin-lispro"],
  ["Semaglutide & tirzepatide", "semaglutide", "tirzepatide"],
  ["Afamelanotide & bremelanotide", "afamelanotide", "bremelanotide"],
];

function matches(records: Option[], query: string, selected: string[]) {
  const term = normalizeSearch(query);
  return records.flatMap(record => {
    if (selected.includes(record.slug)) return [];
    const names = [record.name, ...record.aliases, record.slug];
    const ranks: number[] = names.map(value => {
      const name = normalizeSearch(value);
      return name === term ? 0 : name.startsWith(term) ? 1 : name.includes(term) ? 2 : 3;
    });
    const rank = Math.min(...ranks);
    if (rank === 3) return [];
    const match = names[ranks.indexOf(rank)];
    return [{ ...record, rank, match }];
  }).sort((a, b) => a.rank - b.rank || a.name.localeCompare(b.name, "en"));
}

function ShareSelection({ selected }: { selected: string[] }) {
  const [status, setStatus] = useState("");
  async function copy() {
    const url = new URL("/compare", location.origin);
    url.searchParams.set("compounds", selected.join(","));
    try {
      await navigator.clipboard.writeText(url.href);
      setStatus("Link copied");
    } catch {
      setStatus(url.href);
    }
  }
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-3">
      <button type="button" onClick={copy} className="min-h-11 text-nitrogen hover:underline">Copy comparison link</button>
      <span role="status">{status && (status === "Link copied" ? status : "Copy manually")}</span>
      {status.startsWith("http") && (
        <input readOnly aria-label="Comparison link" value={status} onFocus={e => e.target.select()}
          className="min-h-11 w-full rounded-md border border-rule bg-paper px-2 font-normal" />
      )}
    </div>
  );
}

const action = "inline-flex min-h-11 items-center font-semibold text-nitrogen hover:underline";

export function ComparisonBuilder({ records, hasTable }: { records: Option[]; hasTable: boolean }) {
  const { selected, ready, toggle, choose } = useComparison();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const full = selected.length === 4;
  const expanded = open && !full;
  const results = expanded ? matches(records, query, selected) : [];

  function close() {
    setOpen(false);
    setActive(-1);
  }

  function pick(slug: string) {
    toggle(slug);
    setQuery("");
    close();
    if (selected.length === 3) document.getElementById("builder")?.focus({ preventScroll: true });
  }

  return (
    <section id="builder" tabIndex={-1} aria-label="Comparison builder"
      className="mt-4 mb-5 scroll-mt-24 rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <label htmlFor="compare-search" className="font-semibold">Find a compound</label>
        <span className="text-sm text-muted tabular-nums">{selected.length} of 4 selected</span>
      </div>
      <div className="relative mt-2">
        <svg aria-hidden="true" viewBox="0 0 20 20" className="pointer-events-none absolute top-3.5 left-3 size-5 text-muted"
          stroke="currentColor" fill="none" strokeWidth="1.6">
          <circle cx="8" cy="8" r="6" /><path d="m13 13 5 5" />
        </svg>
        <input ref={input} id="compare-search" type="search" role="combobox" autoComplete="off" disabled={!ready || full}
          aria-autocomplete="list" aria-controls="compare-options" aria-expanded={expanded}
          aria-activedescendant={results[active] ? `compare-option-${active}` : undefined}
          placeholder={full ? "Remove one to add another" : "Name, brand or alias"}
          value={query} className="min-h-12 w-full rounded-lg border border-muted/60 bg-paper py-2 pr-3 pl-10 text-base placeholder:text-muted"
          onFocus={() => setOpen(true)} onClick={() => setOpen(true)} onBlur={close}
          onChange={e => { setQuery(e.target.value); setActive(-1); setOpen(true); }}
          onKeyDown={e => {
            if (e.nativeEvent.isComposing) return;
            if (e.key === "Escape" && expanded) {
              e.preventDefault();
              close();
            } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              setOpen(true);
              const size = expanded ? results.length : matches(records, query, selected).length;
              if (!size) return;
              const index = e.key === "ArrowDown" ? (active + 1) % size : active <= 0 ? size - 1 : active - 1;
              setActive(index);
              requestAnimationFrame(() => document.getElementById(`compare-option-${index}`)?.scrollIntoView({ block: "nearest" }));
            } else if (e.key === "Enter" && expanded && (active >= 0 || query.trim())) {
              e.preventDefault();
              const match = results[Math.max(0, active)];
              if (match) pick(match.slug);
            }
          }} />
        <div hidden={!expanded} className="absolute inset-x-0 top-full z-20 mt-1 max-h-[min(19rem,42dvh)] overflow-y-auto overscroll-contain rounded-lg border border-rule bg-paper-raised shadow-lg">
          <ul id="compare-options" role="listbox" aria-label="Available compounds" className="divide-y divide-rule">
            {results.map((record, index) => (
              <li key={record.slug} id={`compare-option-${index}`} role="option" aria-selected={index === active}
                onMouseDown={e => e.preventDefault()} onClick={() => pick(record.slug)}
                className="flex min-h-12 cursor-pointer items-center justify-between gap-3 px-3 py-2 hover:bg-nitrogen-wash aria-selected:bg-nitrogen-wash">
                <span className="[overflow-wrap:anywhere]">{record.name}
                  {record.match !== record.name && <span className="ml-2 text-sm text-muted">{record.match}</span>}
                </span>
                <span aria-hidden="true" className="text-xl text-nitrogen">+</span>
              </li>
            ))}
          </ul>
          {!results.length && <p role="status" className="p-3 text-sm">No available match. Try another name or check your selections.</p>}
        </div>
      </div>
      {selected.length > 0 ? (
        <>
          <div className="mt-3 flex flex-wrap gap-2">
            {selected.map(slug => {
              const name = records.find(record => record.slug === slug)?.name ?? slug;
              return (
                <button type="button" key={slug} aria-label={`Remove ${name}`}
                  onClick={() => { toggle(slug); requestAnimationFrame(() => { input.current?.focus({ preventScroll: true }); close(); }); }}
                  className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-full bg-nitrogen-wash px-4 text-sm font-semibold text-nitrogen [overflow-wrap:anywhere] hover:underline">
                  {name}<span aria-hidden="true" className="text-lg">×</span>
                </button>
              );
            })}
            <button type="button" className="min-h-11 px-2 text-sm text-muted underline" onClick={() => { choose([]); setQuery(""); }}>Clear all</button>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-5 border-t border-rule pt-1 text-sm font-semibold">
            {selected.length === 1 && <span className="font-normal text-muted">Add another compound to compare.</span>}
            {hasTable && <a href="#attributes" className={action}>Attribute table</a>}
            <a href="#comparison-records" className={action}>Records</a>
            {selected.length === 2 && <Link prefetch={false} href={comparisonHref(selected)} className={action}>View pair comparison</Link>}
            {selected.length >= 2 && <ShareSelection key={selected.join(",")} selected={selected} />}
          </div>
        </>
      ) : (
        <div className="mt-3 flex flex-wrap items-center gap-x-4 text-sm max-sm:flex-col max-sm:items-start">
          <span className="text-muted max-sm:mt-1">Start with a pair</span>
          {starters.map(([label, first, second]) => (
            <button key={first} type="button" disabled={!ready} className={action} onClick={() => { setQuery(""); choose([first, second]); }}>{label}</button>
          ))}
          <Link href="/#record" className="inline-flex min-h-11 items-center text-nitrogen underline">Browse catalog</Link>
        </div>
      )}
    </section>
  );
}

export function StoryComparison() {
  const { choose, ready, selected } = useComparison();
  return (
    <button type="button" disabled={!ready} className="min-h-12 rounded-lg bg-nitrogen px-4 py-2 text-sm font-semibold text-paper-raised hover:underline"
      onClick={event => {
        choose(["ll-37", "afamelanotide"]);
        const story = event.currentTarget.closest("details");
        if (story) story.open = false;
        document.getElementById("builder")?.focus();
      }}>
      {selected.length ? "Replace selection with" : "Compare"} LL-37 and afamelanotide
    </button>
  );
}
