import { ToolJsonLd } from "@/components/ToolJsonLd";
import { ToolNav } from "@/components/ResearchTools";
import Link from "next/link";
import { Suspense } from "react";
import { compounds } from "@/lib/catalog";
import { clinicalClaims } from "@/lib/clinical-research";
import { pageMetadata } from "@/lib/site";
import { Research } from "./Research";

export const metadata = pageMetadata(
  "Clinical research directory",
  "Search cited human studies and regulatory clinical records by compound, finding, PMID, source and year. Follow each claim to its original citation.",
  "/clinical-research",
);

export default function ClinicalResearch() {
  const rows = clinicalClaims(compounds);
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
      <ToolNav current="/clinical-research" />
      <ToolJsonLd metadata={metadata} />
      <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Clinical research directory</h1>
      <p className="my-4 max-w-3xl text-ink-soft">
        Browse {rows.length} cited clinical claims across {new Set(rows.map(r => r.slug)).size} compounds.
        The <Link className="text-nitrogen underline" href="/method#evidence-tiers">clinical tier</Link> includes
        human studies and regulatory records. One source can support several claims.
        Dates refer to the source. The directory covers citations in this catalog only.
      </p>
      <p className="my-4 max-w-3xl text-sm text-ink-soft">
        See how the same paper supports separate claims for{" "}
        <Link href="/compounds/semaglutide#claim-pmid-34170647" className="text-nitrogen underline">semaglutide</Link> and{" "}
        <Link href="/compounds/tirzepatide#claim-pmid-34170647" className="text-nitrogen underline">tirzepatide</Link>.
      </p>
      <Suspense fallback={<p>Loading citations…</p>}><Research rows={rows} /></Suspense>
    </div>
  );
}
