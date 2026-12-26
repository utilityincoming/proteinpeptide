"use client";

import PaletteSearch from "./PaletteSearch";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useQuickJump } from "./useCatalogSearch";

export function CatalogPalette() {
  const button = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const { entries, error, retry } = useQuickJump(open);
  const home = usePathname() === "/";
  const [scrolledPast, setScrolledPast] = useState(false);
  // The homepage has its own search. Show this one only when that is out of view.
  const redundant = home && !scrolledPast;

  useEffect(() => {
    const search = home && document.getElementById("home-search");
    if (!search) return;
    // Treat a field behind the sticky header as out of view.
    // Scroll restoration can queue several entries. Only the last one is current.
    const observer = new IntersectionObserver(
      entries => setScrolledPast(!entries[entries.length - 1].isIntersecting),
      { rootMargin: "-64px 0px 0px" },
    );
    observer.observe(search);
    return () => {
      observer.disconnect();
      setScrolledPast(false);
    };
  }, [home]);

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      const shortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      const slash = event.key === "/" && !event.altKey && !event.ctrlKey && !event.metaKey &&
        !(event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable]"));
      if (!shortcut && !slash) return;
      event.preventDefault();
      if (dialog.current?.open) return;
      const search = redundant && document.getElementById("home-search");
      if (search) {
        search.focus();
        return;
      }
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setOpen(true);
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [redundant]);

  useEffect(() => {
    if (open && !dialog.current?.open) {
      dialog.current?.showModal();
      dialog.current?.querySelector("input")?.focus();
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
        className={`flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg text-ink-soft transition-[opacity,visibility] duration-150 hover:bg-nitrogen-wash hover:text-nitrogen lg:w-52 lg:border lg:border-rule lg:bg-paper lg:px-3 ${redundant ? "invisible opacity-0" : ""}`}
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
          const previous = opener.current;
          if (previous && previous !== document.body && previous.getClientRects().length) previous.focus();
          else button.current?.focus();
        }}
        className="fixed inset-x-0 top-0 mx-auto mt-0 max-h-[95dvh] w-full max-w-xl rounded-b-xl sm:top-[10vh] sm:max-h-[80dvh] sm:rounded-xl border border-rule bg-paper-raised p-4 text-ink shadow-2xl backdrop:bg-black/50 sm:p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 id="palette-title" className="font-serif text-2xl">Search the catalog</h2>
          <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 px-2 text-sm text-nitrogen">Close</button>
        </div>
        <PaletteSearch entries={entries} error={error} retry={retry} close={() => dialog.current?.close()} />
      </dialog>}
    </>
  );
}
