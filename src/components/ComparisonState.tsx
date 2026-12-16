"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const storageKey = "proteinpeptide.comparison";
const limit = 4;
const slugs = new Set(process.env.COMPARISON_SLUGS!.split(","));

export function comparisonHref(selected: string[]) {
  if (selected.length === 2) return `/compare/${[...selected].sort().join("-vs-")}`;
  return selected.length ? `/compare?compounds=${selected.join(",")}` : "/compare";
}

const Context = createContext<{
  selected: string[];
  ready: boolean;
  toggle: (slug: string) => void;
}>({
  selected: [],
  ready: false,
  toggle: () => {},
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
      const explicit = url.pathname === "/compare" ? url.searchParams.get("compounds") : null;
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

  function toggle(slug: string) {
    const included = selected.includes(slug);
    if (!included && selected.length === limit) return;
    const next = included ? selected.filter((item) => item !== slug) : [...selected, slug];
    setSelected(next);
    if (window.location.pathname === "/compare") {
      const url = new URL(window.location.href);
      url.searchParams.set("compounds", next.join(","));
      window.history.pushState(null, "", url);
    }
    try { localStorage.setItem(storageKey, next.join(",")); } catch {}
    setAnnouncement(`${next.length} of ${limit} compounds selected for comparison.`);
  }

  return (
    <Context.Provider value={{ selected, ready, toggle }}>
      {children}
      <p className="sr-only" role="status">{announcement}</p>
    </Context.Provider>
  );
}

export function useComparison() {
  return useContext(Context);
}

export function CompareNav() {
  const pathname = usePathname();
  const current = pathname === "/compare" || pathname.startsWith("/compare/");
  const { selected } = useComparison();
  return (
    <Link
      href={comparisonHref(selected)}
      aria-current={current ? "page" : undefined}
      prefetch={false}
      className="flex min-h-12 items-center justify-between gap-2 px-5 font-semibold text-nitrogen hover:underline aria-[current=page]:underline lg:min-h-11 lg:px-0"
    >
      <span>Compare<span className="lg:hidden"> compounds</span></span>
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
  if (ready && !included && selected.length === 1) {
    return <Link href={comparisonHref([...selected, slug])} onClick={() => toggle(slug)}
      aria-label={`Compare ${name} with the selected compound`}
      className={`inline-flex min-h-11 items-center font-sans text-sm font-semibold ${style}`}>
      + Compare
    </Link>;
  }
  const label = compact ? "+ Compare" : "Add to comparison";
  return (
    <button
      type="button"
      disabled={!ready || full}
      aria-label={`${included ? "Remove from comparison" : label} · ${name}${full ? ", comparison full" : ""}`}
      aria-pressed={included}
      onClick={() => toggle(slug)}
      className={`min-h-11 shrink-0 font-sans text-sm font-semibold ${style}`}
    >
      {included ? "Remove" : label}
    </button>
  );
}
