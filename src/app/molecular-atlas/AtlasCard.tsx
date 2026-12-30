"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BackboneSchematic } from "@/components/BackboneSchematic";
import { RegistryReferences } from "@/components/RegistryReferences";
import { atlasTopologies, atlasProvenance, type AtlasIndexEntry } from "@/lib/atlas-filter";
import type { architectureFor } from "@/lib/molecular-architecture";

type Architecture = NonNullable<ReturnType<typeof architectureFor>>;
type DiagramData = Pick<Architecture, "tracks" | "features"> & { height: number };

function AtlasDiagram({ name, architecture, path, eager }: {
  name: string; architecture: DiagramData; path: string; eager: boolean;
}) {
  const slot = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(eager);
  useEffect(() => {
    if (ready || !slot.current) return;
    const show = () => setReady(true);
    if (!window.IntersectionObserver) {
      const frame = requestAnimationFrame(show);
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) show();
    }, { rootMargin: "600px 0px" });
    observer.observe(slot.current);
    window.addEventListener("beforeprint", show);
    return () => {
      observer.disconnect();
      window.removeEventListener("beforeprint", show);
    };
  }, [ready]);

  return <div ref={slot} className="w-full max-w-[450px]" style={{ aspectRatio: `300 / ${architecture.height}` }}>
    {ready ? <BackboneSchematic name={name} architecture={architecture} /> :
      <a data-atlas-diagram="" href={path + "#architecture"}
        className="flex h-full items-center justify-center text-sm text-nitrogen underline">View {name} diagram</a>}
  </div>;
}

type CardProps = {
  index: AtlasIndexEntry;
  name: string;
  architecture: DiagramData;
  numbering: Architecture["numbering"];
  form?: string;
  parent?: Architecture["molecular"]["precursorReference"];
  checkedOn?: string;
  sequenceClaimId: string;
  related: readonly { name: string; pair: string; aligned: boolean }[];
  eager: boolean;
  children: ReactNode;
};

export function AtlasCard({ index, name, architecture, numbering, form, parent, checkedOn, sequenceClaimId, related, eager, children }: CardProps) {
  const { slug } = index;
  const path = `/compounds/${slug}`;
  const count = architecture.tracks.reduce((total, track) => total + track.residues.length, 0);
  return <article data-atlas-record={slug} className="flex min-w-0 flex-1 flex-col rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
    <h3 className="font-serif text-xl leading-tight [overflow-wrap:anywhere]">
      <Link href={path + "#architecture"} data-atlas-monograph="" prefetch={false} className="inline-flex min-h-11 items-center text-nitrogen underline-offset-4 hover:underline">{name}</Link>
    </h3>
    <p className="mt-1 text-sm tabular-nums text-muted">{count} residues · {architecture.tracks.length === 1 ? "1 displayed chain" : architecture.tracks.length + " displayed chains"}</p>
    <p data-atlas-topology={index.topologies.join(" ")} className="mt-1 text-xs leading-relaxed text-ink-soft">{index.topologies.map(topology => atlasTopologies[topology]).join(" · ")}</p>
    <div className="mt-3 flex min-h-28 items-center justify-center rounded-lg border border-rule bg-paper px-1 py-2 sm:px-3">
      <AtlasDiagram name={name} architecture={architecture} path={path} eager={eager} />
    </div>
    <p className="mt-2 text-xs leading-relaxed text-muted">{numbering}</p>
    {form && <p className="mt-2 text-xs text-muted">{form}</p>}
    {parent?.kind === "parent_protein" && <p data-precursor-scope="parent_protein" className="mt-2 text-xs text-muted">
      <Link href={path + "#claim-" + parent.claimId} prefetch={false} className="text-nitrogen underline underline-offset-4">{parent.label}</Link> · {parent.count} residues
    </p>}
    <div className="mt-3 flex-1">
    {architecture.features.length > 0 && <details open={architecture.features.length <= 6} className="border-t border-rule">
      <summary data-atlas-annotation-count={architecture.features.length} className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-ink-soft">{`Filed annotations (${architecture.features.length})`}</summary>
      <ul className="space-y-1.5 pb-3 text-sm leading-relaxed text-ink-soft">
      {architecture.features.map(feature => (
        <li key={feature.label}>
          <Link href={path + "#claim-" + feature.claimId} prefetch={false} className="inline-block py-1 text-nitrogen underline underline-offset-4">{feature.label}</Link>
        </li>
      ))}
      </ul>
    </details>}
    </div>
    {slug.startsWith("insulin-") && architecture.tracks.length === 2 &&
      <Link href="/compounds/insulin#claim-insulin-uniprot" prefetch={false} className="mt-2 text-sm text-nitrogen underline underline-offset-4">Mature human insulin baseline</Link>}
    <div data-atlas-provenance={index.provenance} className="mt-3 border-t border-rule pt-2">
      <p className="text-xs leading-relaxed text-muted">{atlasProvenance[index.provenance]}{checkedOn && <> · checked <time dateTime={checkedOn}>{checkedOn}</time></>}</p>
      <Link href={path + "#claim-" + sequenceClaimId} prefetch={false} className="inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">Sequence reference</Link>
    </div>
    <RegistryReferences slug={slug} identifiers={index.registryIdentifiers ?? []} compact />
    {children}
    {related.length > 0 && <details className="border-t border-rule">
      <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-nitrogen">Related comparisons ({related.length})</summary>
      <ul className="space-y-2 pb-2">
        {related.map(link => <li key={link.pair} className="min-w-0 text-sm">
          <Link data-atlas-related={link.aligned ? "aligned" : "side-by-side"} href={`/compare/${link.pair}#comparative-architecture`} prefetch={false} className="inline-flex min-h-11 items-center text-nitrogen underline underline-offset-4">{link.name}</Link>
          <p className="text-xs text-muted">{link.aligned ? "Residue alignment available" : "Side-by-side architecture"}</p>
        </li>)}
      </ul>
    </details>}
  </article>;
}
