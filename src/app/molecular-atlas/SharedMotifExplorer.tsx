"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import type { AtlasIndexEntry } from "@/lib/atlas-filter";

const MotifExplorer = dynamic(() => import("./MotifExplorer"), {
  loading: () => <p role="status">Loading motif explorer…</p>,
});

type Entry = AtlasIndexEntry & { name: string };
export type MotifComparison = { first: string; second: string; pair: string };
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nitrogen";

export function SharedMotifExplorer({ entries, comparisons }: { entries: readonly Entry[]; comparisons: readonly MotifComparison[] }) {
  const [open, setOpen] = useState(false);
  return <div>
    <p className="mt-1 text-sm text-ink-soft">Find exact sequence windows shared by filed backbones across the entire atlas, then inspect their chain positions.</p>
    <button type="button" data-motif-explorer-open="" aria-expanded={open} aria-controls="shared-motifs-panel" onClick={() => setOpen(value => !value)}
      className={"mt-3 min-h-11 rounded-md border border-rule bg-paper px-3 font-semibold text-sm text-nitrogen " + focus}>{open ? "Close motif explorer" : "Open motif explorer"}</button>
    <div id="shared-motifs-panel" hidden={!open}>{open && <MotifExplorer entries={entries} comparisons={comparisons} />}</div>
  </div>;
}
