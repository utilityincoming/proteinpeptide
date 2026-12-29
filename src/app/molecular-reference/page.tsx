import { ToolJsonLd } from "@/components/ToolJsonLd";
import Link from "next/link";
import { ToolNav } from "@/components/ResearchTools";
import { Suspense } from "react";
import { compounds } from "@/lib/catalog";
import { molecularRecord } from "@/lib/molecular-reference";
import { pageMetadata } from "@/lib/site";
import { Inspector } from "./Inspector";

export const metadata = pageMetadata(
  "Molecular weight and sequence reference",
  "Look up cited peptide and protein molar masses, convert units and inspect individual residues by chain alongside the original sequence notation.",
  "/molecular-reference",
);

export default function MolecularReference() {
  const records = compounds.map(molecularRecord).sort((a, b) => a.name.localeCompare(b.name, "en"));
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
      <ToolNav current="/molecular-reference" />
      <ToolJsonLd metadata={metadata} />
      <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Molecular weight and sequence</h1>
      <p className="mt-3 max-w-3xl text-ink-soft">
        The catalog lists molar mass for {records.filter(r => r.weight != null).length} of {records.length} compounds
        and sequence positions for {records.filter(r => r.strands.length).length}. Mass comes from the cited record.
        A sequence alone can omit chemical modifications that affect mass.
      </p>
      <p className="my-4 max-w-3xl text-sm text-ink-soft">
        See how the catalog records two chains for{" "}
        <Link href="/compounds/insulin" className="text-nitrogen underline">insulin</Link> and preserves modified residues for{" "}
        <Link href="/compounds/ghrp-2" className="text-nitrogen underline">GHRP-2</Link>.
      </p>
      <Link href="/molecular-atlas" prefetch={false} className="mb-2 inline-flex min-h-11 items-center text-sm font-semibold text-nitrogen underline underline-offset-4">Browse the illustrated molecular atlas →</Link>
      <p className="mb-3 text-sm"><Link href="/molecular-atlas#knowledge-graph" prefetch={false} className="text-nitrogen underline underline-offset-4">Scientific knowledge graph and JSON export</Link></p>
      <p className="mb-3 text-sm"><Link href="/molecular-atlas#shared-motifs" prefetch={false} className="text-nitrogen underline underline-offset-4">Find shared residue windows across the atlas</Link></p>
      <p className="mb-3 text-sm"><Link href="/molecular-atlas#molecular-chemistry" prefetch={false} className="text-nitrogen underline underline-offset-4">Explore filed molecular chemistry</Link></p>
      <p className="mb-3 text-sm"><Link href="/molecular-atlas#molecular-forms" prefetch={false} className="text-nitrogen underline underline-offset-4">Compare filed molecular forms and precursor scope</Link></p>
      <Suspense fallback={<p>Loading records…</p>}><Inspector records={records} /></Suspense>
    </div>
  );
}
