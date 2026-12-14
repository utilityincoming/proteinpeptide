import Link from "next/link";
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
      <Link className="text-sm text-nitrogen underline" href="/explore">Compound explorer</Link>
      <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Molecular weight and sequence</h1>
      <p className="mt-3 max-w-3xl text-ink-soft">
        The catalog lists molar mass for {records.filter(r => r.weight != null).length} of {records.length} compounds
        and sequence positions for {records.filter(r => r.strands.length).length}. Mass comes from the cited record.
        A sequence alone can omit chemical modifications that affect mass.
      </p>
      <Suspense fallback={<p>Loading records…</p>}><Inspector records={records} /></Suspense>
    </div>
  );
}
