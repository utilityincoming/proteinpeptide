"use client";

import { EmptyMark } from "@/components/Cited";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { usePaletteTools, useQuickJump } from "./useCatalogSearch";

export function HomeSearch({ count }: { count: number }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [filter, setFilter] = useState("");
  const [limit, setLimit] = useState(8);
  const { entries, error, retry } = useQuickJump(open);
  const { tools, loadFailed } = usePaletteTools(open);
  const results = useMemo(() => entries && query.trim()
    ? tools?.paletteResults(entries, query, false, { filter, limit })
    : undefined, [tools, entries, query, filter, limit]);
  const { groups = [], shared, categories = [], destination, total = 0, suggested } = results ?? {};
  const items = groups.flatMap(group => group.items);
  const expanded = open && !!query.trim();

  function update(value: string) {
    // On phones, start the results at the top of the screen, above the keyboard.
    if (!expanded && value.trim() && window.matchMedia("(width < 40rem)").matches) {
      input.current?.form?.scrollIntoView({ block: "start" });
    }
    setQuery(value);
    setFilter("");
    setLimit(8);
    setActive(-1);
    setOpen(true);
  }

  function close() {
    setOpen(false);
    setActive(-1);
  }

  return (
    <div className="order-last mt-5 max-w-xl sm:mt-6" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) close();
    }}>
      <div className="relative">
        <form role="search" aria-label="Find a compound" action="/#record" method="get"
          onSubmit={event => {
            if (!query.trim() || error || loadFailed) return;
            event.preventDefault();
            setOpen(true);
            const target = active >= 0 ? items[active] : destination;
            if (target) {
              close();
              router.push(target.href);
            } else {
              input.current?.focus();
              setLimit(Math.max(limit, 16));
            }
          }}
          className="flex scroll-mt-20 items-center gap-2 rounded-xl border border-nitrogen/35 bg-paper-raised p-1.5 pl-3 shadow-sm focus-within:ring-2 focus-within:ring-nitrogen sm:gap-3 sm:pl-4">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="hidden shrink-0 text-muted min-[360px]:block">
            <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
          </svg>
          <input id="home-search" ref={input} type="search" name="q" role="combobox" autoComplete="off"
            aria-keyshortcuts="Control+K Meta+K /"
            aria-label="Search by name, brand, or trial" placeholder="Name, brand, or trial"
            aria-autocomplete="list" aria-expanded={expanded}
            aria-controls="home-options"
            aria-activedescendant={items[active] ? `home-option-${active}` : undefined}
            className="peer min-h-11 min-w-0 flex-1 text-base outline-hidden! placeholder:text-muted sm:text-lg"
            value={query} onFocus={() => setOpen(true)} onChange={event => update(event.target.value)}
            onKeyDown={event => {
              if (event.key === "Escape" && expanded) {
                event.preventDefault();
                close();
              }
              if (!query.trim() || !items.length || !["ArrowDown", "ArrowUp"].includes(event.key)) return;
              event.preventDefault();
              setOpen(true);
              const step = event.key === "ArrowDown" ? 1 : -1;
              const next = active < 0 ? (step > 0 ? 0 : items.length - 1) : (active + step + items.length) % items.length;
              setActive(next);
              requestAnimationFrame(() => document.getElementById(`home-option-${next}`)?.scrollIntoView({ block: "nearest" }));
            }} />
          <kbd aria-hidden="true" className="hidden rounded border border-rule bg-paper px-1.5 text-sm text-muted lg:peer-[:placeholder-shown:not(:focus)]:inline">/</kbd>
          <button className="min-h-11 rounded-lg bg-nitrogen px-3 font-semibold text-paper-raised hover:underline sm:px-6">Search</button>
        </form>
        {!expanded && <div id="home-options" role="listbox" aria-label="Catalog results" hidden />}
        {expanded && (
          <div className="absolute inset-x-0 top-full z-30 mt-2 rounded-xl border border-rule bg-paper-raised p-2 shadow-lg"
            onMouseDown={event => {
              if (event.target instanceof Element && !event.target.closest("select")) event.preventDefault();
            }}>
            <div className="flex items-center gap-2">
              <p role="status" className="flex-1 px-2 py-1 text-sm text-muted">
                {!loadFailed && !error && results && !shared && !items.length && <EmptyMark />}
                {loadFailed ? "Suggestions unavailable. Reload the page to try again."
                  : error ? "Search unavailable." : !results ? "Loading…" : shared ? `Both names refer to ${shared.name}.`
                  : suggested ? "No matches. Choose a spelling suggestion below."
                  : !items.length ? "No matches. Try a compound or brand name." : items.length < total
                    ? `${items.length} of ${total} results`
                    : `${total} result${total === 1 ? "" : "s"}`}
              </p>
              {categories.length > 1 && (
                <select aria-label="Filter suggestions by type" value={filter}
                  className="min-h-11 w-32 shrink-0 rounded-lg sm:w-auto border border-rule bg-paper px-2 text-base text-ink"
                  onChange={event => {
                    setFilter(event.target.value);
                    setActive(-1);
                    setLimit(8);
                    input.current?.focus();
                  }}>
                  <option value="">All types</option>
                  {categories.map(({ title, count }) => (
                    <option key={title} value={title}>{title} ({count})</option>
                  ))}
                </select>
              )}
            </div>
            {error && <button type="button" className="min-h-11 px-2 text-nitrogen underline" onClick={retry}>Retry</button>}
            {tools ? <tools.SearchOptions key={JSON.stringify([query, filter])} prefix="home" groups={groups} active={active} onChoose={close} />
              : <div id="home-options" role="listbox" aria-label="Catalog results" hidden />}
            {(loadFailed || (results && !total)) && (
              <Link href={`/?q=${encodeURIComponent(query.trim())}#record`} prefetch={false} onClick={close}
                className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-nitrogen underline">
                Search the full catalog and claims →
              </Link>
            )}
            {items.length < total && (
              <button type="button" className="min-h-11 w-full text-sm font-semibold text-nitrogen hover:underline"
                onClick={() => {
                  setLimit(limit + 16);
                  setActive(-1);
                  input.current?.focus({ preventScroll: true });
                }}>
                Show more results
              </button>
            )}
          </div>
        )}
      </div>
      <div className="mt-1 flex flex-wrap items-center gap-x-3 text-sm text-muted sm:gap-x-4 sm:text-[0.9375rem]">
        Try
        {["Insulin", "Semaglutide"].map(example => (
          <button key={example} aria-describedby="home-search" type="button" className="min-h-11 font-semibold text-nitrogen hover:underline"
            onClick={() => { update(example); input.current?.focus(); }}>{example}</button>
        ))}
        <Link href="/compare/semaglutide-vs-tirzepatide" prefetch={false} aria-describedby="home-search"
          aria-label="Compare Wegovy and Zepbound" aria-labelledby="compare-example"
          className="inline-flex min-h-11 items-center font-semibold text-nitrogen hover:underline">
          <span id="compare-example"><span className="sr-only">Compare </span>Wegovy vs Zepbound <span aria-hidden="true">→</span></span>
        </Link>
        <a href="#record" className="inline-flex min-h-11 items-center font-semibold whitespace-nowrap text-nitrogen hover:underline sm:ml-auto">
          Browse all {count}<span className="sr-only min-[360px]:max-sm:not-sr-only">&nbsp;compounds</span><span aria-hidden="true">&nbsp;↓</span>
        </a>
      </div>
    </div>
  );
}
