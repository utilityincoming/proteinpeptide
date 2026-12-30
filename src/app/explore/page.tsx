import { ToolJsonLd } from "@/components/ToolJsonLd";
import { ToolNav } from "@/components/ResearchTools";
import Link from "next/link";
import { catalogIndex } from "@/lib/catalog-index";
import { explore, type ExplorerRow } from "@/lib/explorer";
import { facetParams } from "@/lib/facets";
import { itemList } from "@/lib/item-list";
import { pageMetadata } from "@/lib/site";
import { Explorer } from "./Explorer";

export const metadata = pageMetadata(
  "Protein and peptide compound explorer",
  "Filter proteins and peptides by cited evidence, class, sequence, residue count and molar mass. Compare up to four records or export matching results.",
  "/explore",
);

export default async function ExplorePage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const params = new URLSearchParams();
  for (const key of facetParams["/explore"]) {
    const value = query[key];
    if (Array.isArray(value)) value.forEach(item => params.append(key, item));
    else if (value !== undefined) params.set(key, value);
  }
  const { rows } = explore(catalogIndex, params);
  const initialRows = rows.map(({ name, slug, kind, category, market, tiers, count, weight, massBasis }): ExplorerRow =>
    ({ name, slug, kind, category, market, tiers, count, weight, massBasis }));
  const list = params.size ? undefined : itemList("Protein and peptide compounds",
    rows.map(row => ({ title: row.name, path: "/compounds/" + row.slug })));

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <Link href="/#record" className="text-sm text-nitrogen underline">Catalog</Link>
      <ToolNav current="/explore" />
      <ToolJsonLd metadata={metadata} list={list} />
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
      <Explorer key={params.toString()} initialQuery={params.toString()} initialRows={initialRows}
        total={catalogIndex.length} availableTiers={[...new Set(catalogIndex.flatMap(row => row.tiers))]} />
    </div>
  );
}
