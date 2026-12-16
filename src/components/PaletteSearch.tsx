import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { JumpEntry } from "@/app/quick-jump/route";

export default function PaletteSearch({ entries, error, retry, close }: {
  entries?: JumpEntry[];
  error: boolean;
  retry: () => void;
  close: () => void;
}) {
  // Keep the input mounted and focused while code and data arrive independently.
  const [tools, setTools] = useState<typeof import("./palette-tools")>();
  const [loadFailed, setLoadFailed] = useState(false);
  useEffect(() => {
    import("./palette-tools").then(setTools, () => setLoadFailed(true));
  }, []);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const [guidesOnly, setGuidesOnly] = useState(false);
  const results = useMemo(() => entries && tools?.paletteResults(entries, query, guidesOnly),
    [tools, entries, query, guidesOnly]);
  const { groups = [], shared, total = 0, suggested } = results ?? {};
  const visible = groups.flatMap(group => group.items);
  const count = total === 1 ? "1 result" : `${total} results`;
  const status = suggested ? "No matches. Choose a spelling suggestion below."
    : !total && guidesOnly ? "No guides found. Clear the guides filter to search all records."
    : !total ? "No matches. Try a compound, brand, or trial name."
    : shared
    ? `Both names refer to ${shared.name}. The catalog compares different compounds. Open the shared record below.`
    : visible.length < total ? `Showing ${visible.length} of ${count}` : count;
  const fullSearch = query.trim() ? `/?q=${encodeURIComponent(query.trim())}#record` : "/#record";

  return (
    <>
      <label htmlFor="palette-search" className="sr-only">Search compounds, trials, classes, comparisons, and guides</label>
      <input
        id="palette-search"
        aria-describedby={guidesOnly ? undefined : "comparison-hint"}
        type="search"
        value={query}
        onChange={(event) => { setQuery(event.target.value); setActive(-1); }}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing) return;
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
            if (suggested && active < 0) return;
            if (guidesOnly && !visible.length) return;
            close();
            router.push(visible[Math.max(active, 0)]?.href ?? fullSearch);
          }
        }}
        role="combobox"
        aria-autocomplete="list"
        aria-controls={results ? "palette-options" : undefined}
        aria-expanded={visible.length > 0}
        aria-activedescendant={visible[active] ? `palette-option-${active}` : undefined}
        placeholder={guidesOnly ? "Guide title, question, or compound" : "Compound, trial, comparison, or guide"}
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
        {loadFailed ? "Suggestions unavailable. Reload the page to try again."
          : error ? "Search could not load." : results ? status : "Loading search…"}
      </p>
      {error && <button type="button" onClick={retry} className="min-h-11 text-sm text-nitrogen underline">Retry</button>}
      {tools && results && (
        <tools.SearchOptions key={JSON.stringify([query, guidesOnly])} prefix="palette" groups={groups}
          active={active} onChoose={close} />
      )}
      {!guidesOnly && !shared && <Link prefetch={false} href={fullSearch} onClick={close} className="inline-flex min-h-11 items-center font-sans text-sm font-semibold text-nitrogen underline">
        Open catalog filters
      </Link>}
    </>
  );
}
