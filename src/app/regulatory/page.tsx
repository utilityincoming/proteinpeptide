import { ToolJsonLd } from "@/components/ToolJsonLd";
import { ToolNav } from "@/components/ResearchTools";
import Link from "next/link";
import { Suspense } from "react";
import { compounds } from "@/lib/catalog";
import { regulatoryRecord } from "@/lib/regulatory";
import { pageMetadata } from "@/lib/site";
import { Directory } from "./Directory";

export const metadata = pageMetadata(
  "U.S. regulatory status explorer",
  "Browse proteins and peptides by catalog label, find FDA and DailyMed citations, and check product-specific U.S. approval records.",
  "/regulatory",
);

export default function RegulatoryPage() {
  const records = compounds.map(regulatoryRecord).sort((a, b) => a.name.localeCompare(b.name, "en"));
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
      <ToolNav current="/regulatory" />
      <ToolJsonLd metadata={metadata} />
      <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">U.S. regulatory status explorer</h1>
      <p className="mt-4 max-w-3xl text-ink-soft">
        Catalog labels group compounds by U.S. status. Approval applies to a specific product and indication.
        A DailyMed listing alone cannot establish approval. A missing citation here leaves the question open.
      </p>
      <aside className="my-6 rounded-xl border border-rule bg-paper-raised p-5">
        <h2 className="font-serif text-xl">Check a product</h2>
        <p className="mt-2">Confirm the formulation, indication and decision date in{" "}
          <a className="underline" href="https://www.accessdata.fda.gov/scripts/cder/daf/">Drugs@FDA</a> or the{" "}
          <a className="underline" href="https://purplebooksearch.fda.gov/">Purple Book</a> for biologics.
          Discontinuation alone gives no reason for withdrawal. Research use gives no assurance of safety for human use.
          {" "}<Link className="text-nitrogen underline" href="/method#regulatory">How to read these labels</Link>
        </p>
      </aside>
      <p className="my-4 max-w-3xl text-sm text-ink-soft">
        Examples of FDA sources include the{" "}
        <Link href="/compounds/igf-1#claim-igf1-mecasermin" className="text-nitrogen underline">Increlex approval letter</Link> and the{" "}
        <Link href="/compounds/epo#claim-epo-epoetin" className="text-nitrogen underline">Epogen label</Link>.
      </p>
      <Suspense fallback={<p>Loading {records.length} records…</p>}><Directory records={records} /></Suspense>
    </div>
  );
}
