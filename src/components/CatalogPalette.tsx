"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { paletteResults } from "@/lib/quick-jump";
import { useQuickJump } from "./useCatalogSearch";

export function CatalogPalette() {
  const button = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const { entries, error, retry } = useQuickJump(open);
  const [guidesOnly, setGuidesOnly] = useState(false);
  const { groups, shared, total } = paletteResults(entries ?? [], query, guidesOnly);
  const visible = groups.flatMap(group => group.items);
  const count = total === 1 ? "1 result" : `${total} results`;
  const status = shared
    ? `Both names refer to ${shared.name}. The catalog compares different compounds. Open the shared record below.`
    : visible.length < total ? `Showing ${visible.length} of ${count}` : count;
  const fullSearch = query.trim() ? `/?q=${encodeURIComponent(query.trim())}#record` : "/#record";

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      const shortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      const slash = event.key === "/" && !event.altKey && !event.ctrlKey && !event.metaKey &&
        !(event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable]"));
      if (!shortcut && !slash) return;
      event.preventDefault();
      if (dialog.current?.open) return;
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setOpen(true);
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    if (open && !dialog.current?.open) {
      dialog.current?.showModal();
      search.current?.focus();
    }
  }, [open]);

  return (
    <>
      <button
        type="button"
        ref={button}
        aria-keyshortcuts="Control+K Meta+K /"
        onClick={(event) => {
          opener.current = event.currentTarget;
          setOpen(true);
        }}
        aria-label="Search catalog"
        aria-haspopup="dialog"
        className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg text-ink-soft hover:bg-nitrogen-wash hover:text-nitrogen lg:w-52 lg:border lg:border-rule lg:bg-paper lg:px-3"
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
        </svg>
        <span className="hidden lg:inline">Search catalog</span>
        <kbd aria-hidden="true" className="ml-auto hidden rounded border border-rule bg-paper-raised px-1.5 text-sm lg:inline">/</kbd>
      </button>
      {open && <dialog
        ref={dialog}
        aria-labelledby="palette-title"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.currentTarget.close();
          }
        }}
        onClose={() => {
          setOpen(false);
          setActive(-1);
          const previous = opener.current;
          if (previous && previous !== document.body && previous.getClientRects().length) previous.focus();
          else button.current?.focus();
        }}
        className="fixed inset-x-0 top-0 mx-auto mt-0 max-h-[95dvh] w-full max-w-xl rounded-b-xl sm:top-[10vh] sm:max-h-[80dvh] sm:rounded-xl border border-rule bg-paper-raised p-4 text-ink shadow-2xl backdrop:bg-black/50 sm:p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 id="palette-title" className="font-serif text-2xl">Search the catalog</h2>
          <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 px-2 font-sans text-sm text-nitrogen">Close</button>
        </div>
        <label htmlFor="palette-search" className="sr-only">Search compounds, classes, comparisons, and guides</label>
        <input
          id="palette-search"
          aria-describedby={guidesOnly ? undefined : "comparison-hint"}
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
              if (guidesOnly && !visible.length) return;
              dialog.current?.close();
              router.push(visible[Math.max(active, 0)]?.href ?? fullSearch);
            }
          }}
          role="combobox"
          aria-autocomplete="list"
          aria-controls="palette-options"
          aria-expanded={visible.length > 0}
          aria-activedescendant={visible[active] ? `palette-option-${active}` : undefined}
          placeholder={guidesOnly ? "Guide title, question, or compound" : "Compound, class, comparison, or guide"}
          className="min-h-12 w-full rounded-md border border-muted bg-paper px-3 font-sans"
        />
        {!guidesOnly && (
          <p id="comparison-hint" className="mt-2 text-sm text-muted">
            Use “vs” between names or brands. Results compare compounds.
          </p>
        )}
        <label className="flex min-h-11 items-center gap-2 font-sans text-sm">
          <input type="checkbox" checked={guidesOnly} onChange={event => {
            setGuidesOnly(event.target.checked);
            setActive(-1);
          }} />
          Evidence guides only
        </label>
        <p role="status" className="mt-2 font-sans text-sm text-muted">
          {error ? "Search could not load." : entries ? status : "Loading search…"}
        </p>
        {error && <button type="button" onClick={retry} className="min-h-11 text-sm text-nitrogen underline">Retry</button>}
        <div key={JSON.stringify([query, guidesOnly])} id="palette-options" role="listbox" aria-label="Catalog results" className="mt-2 max-h-[42dvh] overflow-y-auto overscroll-contain">
          {groups.map(({ title, items }) => (
            <div key={title} role="group" aria-label={title}>
              <div aria-hidden="true" className="border-t border-rule px-2 pt-3 pb-1 text-xs font-semibold tracking-widest text-muted uppercase">{title}</div>
              {items.map(item => {
                const index = visible.indexOf(item);
                const { href, name, label, question, matchedAliases } = item;
                return (
                  <Link
                    id={`palette-option-${index}`}
                    key={href}
                    role="option"
                    aria-selected={active === index}
                    tabIndex={-1}
                    prefetch={false}
                    href={href}
                    onClick={() => dialog.current?.close()}
                    className="flex min-h-12 flex-col justify-center rounded-md px-2 py-2 hover:bg-nitrogen-wash hover:text-nitrogen aria-selected:bg-nitrogen-wash aria-selected:text-nitrogen"
                  >
                    <span className="font-semibold">{name}</span>
                    {matchedAliases?.length ? <span className="text-sm text-ink-soft">{matchedAliases.join(" · ")}</span> : null}
                    {(question || title === "Compounds") && <span className="text-sm text-muted">{question ?? label}</span>}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
        {!guidesOnly && !shared && <Link href={fullSearch} onClick={() => dialog.current?.close()} className="inline-flex min-h-11 items-center font-sans text-sm font-semibold text-nitrogen underline">
          Open catalog filters
        </Link>}
      </dialog>}
    </>
  );
}
