import { ToolJsonLd } from "@/components/ToolJsonLd";
import { ToolNav } from "@/components/ResearchTools";
import Link from "next/link";
import { Suspense } from "react";
import { pageMetadata } from "@/lib/site";
import { Explorer } from "./Explorer";

export const metadata = pageMetadata(
  "Compound explorer",
  "Filter proteins and peptides by cited evidence, class, sequence, residue count and molar mass. Compare up to four records or export matching results.",
  "/explore",
);

export default function ExplorePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <Link href="/#record" className="text-sm text-nitrogen underline">Catalog</Link>
      <ToolNav current="/explore" />
      <ToolJsonLd metadata={metadata} />
      <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Compound explorer</h1>
      <p className="mt-3 max-w-3xl text-ink-soft">
        Filter by the evidence each record cites. Open a tier to read its claims, or select up to four compounds to compare.
        {" "}<Link className="text-nitrogen underline" href="/method#evidence-tiers">Evidence key</Link>
      </p>
      <p className="my-4 max-w-3xl text-sm text-ink-soft">
        For a starting point, open the records for{" "}
        <Link href="/compounds/ferritin-heavy" className="text-nitrogen underline">ferritin heavy chain</Link> and{" "}
        <Link href="/compounds/ferritin-light" className="text-nitrogen underline">ferritin light chain</Link>, or{" "}
        <Link href="/compare/ferritin-heavy-vs-ferritin-light" className="text-nitrogen underline">compare the two chains</Link>.
      </p>
      <Suspense fallback={<p className="mt-6">Loading explorer…</p>}><Explorer /></Suspense>
    </div>
  );
}
