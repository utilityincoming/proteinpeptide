"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const storageKey = "proteinpeptide.comparison";
const limit = 4;
const names: Record<string, string> = JSON.parse(process.env.COMPARISON_NAMES!);
const slugs = new Set(Object.keys(names));

export function comparisonHref(selected: string[]) {
  if (selected.length === 2) return `/compare/${[...selected].sort().join("-vs-")}`;
  return selected.length ? `/compare?compounds=${selected.join(",")}` : "/compare";
}

const Context = createContext<{
  selected: string[];
  ready: boolean;
  toggle: (slug: string) => void;
  choose: (slugs: string[]) => void;
  clear: () => void;
  showTray: boolean;
}>({
  selected: [],
  ready: false,
  toggle: () => {}, choose: () => {}, clear: () => {}, showTray: false,
});

export function ComparisonProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [selected, setSelected] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    function sync() {
      let saved = "";
      try { saved = localStorage.getItem(storageKey) ?? ""; } catch {}
      const url = new URL(window.location.href);
      const explicit = url.pathname === "/compare" ? (url.searchParams.get("compounds") ?? url.searchParams.get("ids")) : null;
      const source = explicit ?? saved;
      const valid = [...new Set(source.split(",").filter((slug) => slugs.has(slug)))].slice(0, limit);
      setSelected(valid);
      setReady(true);
      if (url.pathname === "/compare") {
        // Preserve valid shared URLs verbatim, including literal commas.
        if ((valid.length || explicit !== null) && explicit !== valid.join(",")) {
          url.searchParams.set("compounds", valid.join(","));
        }
        if (url.href !== window.location.href) window.history.replaceState(null, "", url);
        try { localStorage.setItem(storageKey, valid.join(",")); } catch {}
      }
    }
    sync();
    window.addEventListener("popstate", sync);
    if (pathname !== "/compare") window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("storage", sync);
    };
  }, [pathname]);

  function clear() {
    setSelected([]);
    try { localStorage.removeItem(storageKey); } catch {}
    setAnnouncement("Comparison cleared.");
  }

  const showTray = selected.length > 0 && !pathname.startsWith("/compare");
  useEffect(() => {
    if (!showTray) return;
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented && !document.querySelector("dialog[open]")) clear();
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [showTray]);

  function toggle(slug: string) {
    const included = selected.includes(slug);
    if (!included && selected.length === limit) return;
    const next = included ? selected.filter((item) => item !== slug) : [...selected, slug];
    choose(next);
  }

  function choose(values: string[]) {
    const next = [...new Set(values.filter(slug => slugs.has(slug)))].slice(0, limit);
    setSelected(next);
    if (window.location.pathname === "/compare") {
      const url = new URL(window.location.href);
      // Give Back an explicit starting selection before storage changes.
      if (!url.searchParams.has("compounds") && !url.searchParams.has("ids")) {
        url.searchParams.set("compounds", selected.join(","));
        window.history.replaceState(null, "", url);
      }
      url.searchParams.delete("ids");
      url.searchParams.set("compounds", next.join(","));
      window.history.pushState(null, "", url);
    }
    try { localStorage.setItem(storageKey, next.join(",")); } catch {}
    setAnnouncement(`${next.length} of ${limit} compounds selected for comparison.`);
  }

  return (
    <Context.Provider value={{ selected, ready, toggle, choose, clear, showTray }}>
      {children}
      <p className="sr-only" role="status">{announcement}</p>
    </Context.Provider>
  );
}

export function useComparison() {
  return useContext(Context);
}

export function CompareNav({ className }: { className: string }) {
  const pathname = usePathname();
  const current = pathname === "/compare" || pathname.startsWith("/compare/");
  const { selected } = useComparison();
  return (
    <Link
      href={comparisonHref(selected)}
      aria-current={current ? "page" : undefined}
      prefetch={false}
      className={className}
    >
      <span>Compare{" "}<span className="lg:hidden">compounds</span></span>
      {selected.length > 0 && (
        <span className="rounded-full bg-nitrogen-wash px-2 py-0.5 text-sm">
          {selected.length}<span className="lg:sr-only"> selected</span>
        </span>
      )}
    </Link>
  );
}

export function CompareButton({ slug, name, compact = false }: { slug: string; name: string; compact?: boolean }) {
  const { selected, toggle, ready } = useComparison();
  const included = selected.includes(slug);
  const full = !included && selected.length >= limit;
  const style = compact
    ? "rounded-md px-2 text-nitrogen hover:bg-nitrogen-wash aria-pressed:bg-nitrogen-wash disabled:text-muted"
    : "rounded-lg bg-nitrogen px-4 text-paper-raised hover:underline aria-pressed:bg-nitrogen-wash aria-pressed:text-nitrogen disabled:bg-rule disabled:text-ink-soft";
  const label = compact ? "+ Compare" : "Add to comparison";
  return (
    <button
      type="button"
      disabled={!ready || full}
      aria-label={`${included ? "Selected, remove from comparison" : label} · ${name}${full ? ", comparison full" : ""}`}
      aria-pressed={included}
      onClick={() => toggle(slug)}
      className={`min-h-11 shrink-0 text-sm font-semibold ${style}`}
    >
      {included ? "Selected" : label}
    </button>
  );
}

export function ComparisonTray() {
  const { selected, showTray, clear } = useComparison();
  if (!showTray) return null;
  const action = "inline-flex min-h-11 items-center rounded-lg bg-nitrogen px-4 font-semibold text-paper-raised disabled:bg-rule disabled:text-muted";
  return (
    <section aria-label="Comparison selection" className="sticky bottom-0 z-30 border-t border-rule bg-paper-raised shadow-lg">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 px-5 py-2 sm:px-8">
        <strong>{selected.length} selected</strong>
        <span className="order-last max-h-16 basis-full overflow-auto text-sm text-ink-soft sm:order-none sm:flex-1">
          {selected.map(slug => names[slug]).join(", ")}
        </span>
        <button type="button" className="min-h-11 text-nitrogen underline" onClick={clear}>Clear</button>
        {selected.length < 2 ? <button disabled className={action}>Compare 1</button> :
          <Link prefetch={false} className={action} href={`/compare?ids=${selected.join(",")}`}>Compare {selected.length}</Link>}
      </div>
    </section>
  );
}
