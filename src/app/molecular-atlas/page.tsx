import Link from "next/link";
import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { BackboneSchematic } from "@/components/BackboneSchematic";
import { atlasComparisonPairs } from "@/lib/comparison-architecture";
import { CLASS_META } from "@/lib/compound";
import { molecularAtlas } from "@/lib/molecular-atlas";
import { pageMetadata } from "@/lib/site";
import { AtlasDirectory } from "./AtlasDirectory";

export const metadata = pageMetadata(
  "Molecular architecture atlas",
  "Browse cited backbone diagrams by family, chain count, disulfides, cyclic links and chemical modifications. Follow each annotation to its source.",
  "/molecular-atlas",
);

export default function MolecularAtlasPage() {
  const entries = molecularAtlas();
  const comparisons = atlasComparisonPairs();
  const families = [...new Set(comparisons.map(pair => pair.first.molecularClass))];
  return (
    <article className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-12">
      <EditorialJsonLd type="CollectionPage" metadata={metadata}
        parent={{ name: "Molecular reference", path: "/molecular-reference" }}
        parts={entries.map(({ record }) => `/compounds/${record.slug}`)} />
      <Link href="/molecular-reference" prefetch={false} className="inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">← Molecular reference</Link>
      <h1 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">Molecular architecture atlas</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
        Browse {entries.length} illustrated records. Each schematic shows cited backbone positions, not a 3D conformation.
        Follow a compound or annotated feature to its filed reference.
      </p>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-y border-rule py-3 text-sm text-ink-soft" aria-label="Diagram legend">
        <span><span aria-hidden="true" className="inline-block w-6 border-t-2 border-dashed border-reference align-middle mr-2" />Disulfide link</span>
        <span><span aria-hidden="true" className="inline-block h-2 w-6 rounded-t-full border-t-2 border-reference align-middle mr-2" />Cyclic link / ring closure</span>
        <span><span aria-hidden="true" className="inline-block size-2 rounded-full bg-reference align-middle mr-2" />Marked residue or modification</span>
      </div>
      <details className="mt-4 border-b border-rule">
        <summary className="min-h-11 cursor-pointer py-3 font-semibold text-nitrogen">Compare illustrated structures ({comparisons.length})</summary>
        <nav aria-label="Illustrated comparisons" className="pb-4">
          {families.map(family => (
            <section key={family} className="mt-4">
              <h2 className="font-serif text-xl">{CLASS_META[family].label}</h2>
              <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
                {comparisons.filter(pair => pair.first.molecularClass === family).map(pair => (
                  <li key={pair.slugs}>
                    <Link data-atlas-comparison="" href={`/compare/${pair.slugs}#comparative-architecture`} prefetch={false}
                      className="inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">{pair.first.name} vs {pair.second.name}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>
      </details>
      <AtlasDirectory entries={entries.map(({ record, architecture, index }) => {
        const path = `/compounds/${record.slug}`;
        const count = architecture.tracks.reduce((total, track) => total + track.residues.length, 0);
        return {
          ...index,
          card: (
            <article data-atlas-record={record.slug} className="flex h-full min-w-0 flex-col rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
              <h3 className="font-serif text-xl leading-tight [overflow-wrap:anywhere]">
                <Link href={path + "#architecture"} data-atlas-monograph="" prefetch={false} className="inline-flex min-h-11 items-center text-nitrogen underline-offset-4 hover:underline">{record.name}</Link>
              </h3>
              <p className="mt-1 text-sm tabular-nums text-muted">{count} residues · {architecture.tracks.length === 1 ? "1 displayed chain" : architecture.tracks.length + " displayed chains"}</p>
              <div className="mt-3 flex min-h-24 items-center justify-center rounded-lg border border-rule bg-paper px-2">
                <BackboneSchematic name={record.name} architecture={architecture} />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">{architecture.numbering}</p>
              {architecture.provenance && <p className="mt-2 text-xs text-muted">{architecture.provenance.form}</p>}
              <ul className="mt-3 flex-1 space-y-1.5 text-sm leading-relaxed text-ink-soft">
                {architecture.features.map(feature => (
                  <li key={feature.label}>
                    <Link href={path + "#claim-" + feature.claimId} prefetch={false} className="inline-block py-1 text-nitrogen underline underline-offset-4">{feature.label}</Link>
                  </li>
                ))}
              </ul>
              {record.slug.startsWith("insulin-") && architecture.tracks.length === 2 &&
                <Link href="/compounds/insulin#claim-insulin-uniprot" prefetch={false} className="mt-2 text-sm text-nitrogen underline underline-offset-4">Mature human insulin baseline</Link>}
              <Link href={path + "#claim-" + architecture.sequenceClaimId} prefetch={false} className="mt-3 inline-flex min-h-11 items-center border-t border-rule text-sm text-nitrogen underline underline-offset-4">Sequence reference</Link>
            </article>
          ),
        };
      })} />
    </article>
  );
}
