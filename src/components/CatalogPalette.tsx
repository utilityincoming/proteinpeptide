"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MARKET_META } from "@/lib/compound";
import { emptyFilters, searchCatalog } from "@/lib/catalog-search";
import { useCatalogSearch } from "./useCatalogSearch";

export function CatalogPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const { entries, error, retry } = useCatalogSearch(open);
  const results = searchCatalog(entries ?? [], { ...emptyFilters, q: query });
  const normalized = query.trim().toLowerCase();
  const rank = (entry: (typeof results)[number]) => entry.names.includes(normalized) ? 0
    : entry.names.some((name) => name.startsWith(normalized)) ? 1 : 2;
  const visible = results.sort((a, b) => rank(a) - rank(b)).slice(0, 8);
  const fullSearch = query.trim() ? `/?q=${encodeURIComponent(query.trim())}#record` : "/#record";

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      if (!dialog.current || dialog.current.open) return;
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.current.showModal();
      search.current?.focus();
      setOpen(true);
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-keyshortcuts="Control+K Meta+K"
        onClick={(event) => {
          opener.current = event.currentTarget;
          dialog.current?.showModal();
          search.current?.focus();
          setOpen(true);
        }}
        className="min-h-11 rounded-md px-1.5 font-sans text-sm font-semibold text-ink hover:bg-nitrogen-wash sm:px-2.5 sm:text-base"
      >Search</button>
      <dialog
        ref={dialog}
        aria-labelledby="palette-title"
        onClose={() => { setOpen(false); setActive(-1); opener.current?.focus(); }}
        className="fixed inset-x-4 top-[12vh] m-auto max-h-[75vh] w-[calc(100%-2rem)] max-w-xl rounded-xl border border-rule bg-paper-raised p-4 text-ink shadow-2xl backdrop:bg-black/50 sm:p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 id="palette-title" className="font-serif text-2xl">Search compounds</h2>
          <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 px-2 font-sans text-sm text-nitrogen">Close</button>
        </div>
        <label htmlFor="palette-search" className="sr-only">Search names, sequences, and claims</label>
        <input
          id="palette-search"
          ref={search}
          type="search"
          value={query}
          onChange={(event) => { setQuery(event.target.value); setActive(-1); }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              if (!visible.length) return;
              event.preventDefault();
              const step = event.key === "ArrowDown" ? 1 : -1;
              const next = active === -1 ? (step > 0 ? 0 : visible.length - 1) : (active + step + visible.length) % visible.length;
              setActive(next);
              document.getElementById(`palette-option-${next}`)?.scrollIntoView({ block: "nearest" });
            }
            if (event.key === "Enter") {
              event.preventDefault();
              dialog.current?.close();
              router.push(visible[active] ? `/compounds/${visible[active].slug}` : fullSearch);
            }
          }}
          role="combobox"
          aria-autocomplete="list"
          aria-controls="palette-options"
          aria-expanded={visible.length > 0}
          aria-activedescendant={visible[active] ? `palette-option-${active}` : undefined}
          placeholder="Name, alias, sequence, category, or claim"
          className="min-h-12 w-full rounded-md border border-muted bg-paper px-3 font-sans"
        />
        <p role="status" className="mt-2 font-sans text-sm text-muted">
          {error ? "Search could not load." : entries ? `${results.length} ${results.length === 1 ? "result" : "results"}` : open ? "Loading search…" : null}
        </p>
        {error && <button type="button" onClick={retry} className="min-h-11 text-sm text-nitrogen underline">Retry</button>}
        <ul id="palette-options" role="listbox" aria-label="Compound results" className="mt-2">
          {visible.map(({ slug, name, market, evidence }, index) => (
            <li
              id={`palette-option-${index}`}
              key={slug}
              role="option"
              aria-selected={active === index}
              className={active === index ? "rounded-md bg-nitrogen-wash" : undefined}
            >
              <Link tabIndex={-1} prefetch={false} href={`/compounds/${slug}`} onClick={() => dialog.current?.close()} className="flex min-h-11 items-center px-2 hover:text-nitrogen"><span>{name}<span className="block text-xs text-muted">{MARKET_META[market].label} · {evidence}</span></span></Link>
            </li>
          ))}
        </ul>
        <Link href={fullSearch} onClick={() => dialog.current?.close()} className="inline-flex min-h-11 items-center font-sans text-sm font-semibold text-nitrogen underline">
          Open catalog filters
        </Link>
      </dialog>
    </>
  );
}
