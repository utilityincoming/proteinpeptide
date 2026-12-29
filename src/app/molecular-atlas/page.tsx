import Link from "next/link";
import { compounds } from "@/lib/catalog";
import { graphPath, knowledgeGraph } from "@/lib/knowledge-graph";
import { RegistryReferences } from "@/components/RegistryReferences";
import { AtlasRelatedRecords, MolecularRelationships } from "@/components/MolecularRelationships";
import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { BackboneSchematic } from "@/components/BackboneSchematic";
import { atlasComparisonPairs, atlasRelatedComparisons } from "@/lib/comparison-architecture";
import { atlasTopologies, atlasProvenance } from "@/lib/atlas-filter";
import { CLASS_META } from "@/lib/compound";
import { molecularAtlas } from "@/lib/molecular-atlas";
import { pageMetadata } from "@/lib/site";
import { AtlasDirectory } from "./AtlasDirectory";
import { KnowledgeGraphExplorer } from "./KnowledgeGraphExplorer";
import { MolecularChemistryExplorer } from "./MolecularChemistryExplorer";
import { MolecularFormExplorer } from "./MolecularFormExplorer";

export const metadata = pageMetadata(
  "Molecular architecture atlas",
  "Explore cited backbone diagrams by molecular family, filed topology, exact residue motif and structural provenance. Compare related illustrated records.",
  "/molecular-atlas",
);

export default function MolecularAtlasPage() {
  const entries = molecularAtlas();
  const graph = knowledgeGraph(compounds);
  const comparisons = atlasComparisonPairs();
  const relationships = atlasRelatedComparisons(comparisons);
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
      <AtlasDirectory motifComparisons={comparisons.map(pair => ({ first: pair.first.slug, second: pair.second.slug, pair: pair.slugs }))} directories={<>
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
      <MolecularChemistryExplorer />
      <MolecularFormExplorer />
      <MolecularRelationships />
      <section id="knowledge-graph" aria-labelledby="knowledge-graph-heading" className="mt-4 scroll-mt-36 border-y border-rule py-4 text-sm">
        <h2 id="knowledge-graph-heading" className="font-serif text-xl text-ink">Scientific knowledge graph</h2>
        <p className="mt-1 leading-relaxed text-ink-soft">Version {graph.schemaVersion} · {graph.summary.nodeCount} nodes and {graph.summary.edgeCount} edges from the checked catalog. Class membership is an editorial filing category; biological relationships are limited to the explicitly filed references.</p>
        <a href={graphPath} download="molecular-graph.json" className="inline-flex min-h-11 items-center font-semibold text-nitrogen underline underline-offset-4">Download graph (JSON)</a>
        <KnowledgeGraphExplorer />
        <Link href="/method#evidence-coverage" prefetch={false} className="mt-2 inline-flex min-h-11 items-center text-nitrogen underline underline-offset-4">Explore catalog evidence coverage →</Link>
      </section>
      </>} entries={entries.map(({ record, architecture, index }) => {
        const path = `/compounds/${record.slug}`;
        const count = architecture.tracks.reduce((total, track) => total + track.residues.length, 0);
        const related = relationships.get(record.slug) ?? [];
        return {
          ...index,
          name: record.name,
          card: (
            <article data-atlas-record={record.slug} className="flex min-w-0 flex-1 flex-col rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
              <h3 className="font-serif text-xl leading-tight [overflow-wrap:anywhere]">
                <Link href={path + "#architecture"} data-atlas-monograph="" prefetch={false} className="inline-flex min-h-11 items-center text-nitrogen underline-offset-4 hover:underline">{record.name}</Link>
              </h3>
              <p className="mt-1 text-sm tabular-nums text-muted">{count} residues · {architecture.tracks.length === 1 ? "1 displayed chain" : architecture.tracks.length + " displayed chains"}</p>
              <p data-atlas-topology={index.topologies.join(" ")} className="mt-1 text-xs leading-relaxed text-ink-soft">{index.topologies.map(topology => atlasTopologies[topology]).join(" · ")}</p>
              <div className="mt-3 flex min-h-28 items-center justify-center rounded-lg border border-rule bg-paper px-1 py-2 sm:px-3">
                <BackboneSchematic name={record.name} architecture={architecture} />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">{architecture.numbering}</p>
              {architecture.provenance && <p className="mt-2 text-xs text-muted">{architecture.provenance.form}</p>}
              {architecture.molecular.precursorReference?.kind === "parent_protein" && <p data-precursor-scope="parent_protein" className="mt-2 text-xs text-muted">
                <Link href={path + "#claim-" + architecture.molecular.precursorReference.claimId} prefetch={false} className="text-nitrogen underline underline-offset-4">{architecture.molecular.precursorReference.label}</Link> · {architecture.molecular.precursorReference.count} residues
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
              {record.slug.startsWith("insulin-") && architecture.tracks.length === 2 &&
                <Link href="/compounds/insulin#claim-insulin-uniprot" prefetch={false} className="mt-2 text-sm text-nitrogen underline underline-offset-4">Mature human insulin baseline</Link>}
              <div data-atlas-provenance={index.provenance} className="mt-3 border-t border-rule pt-2">
                <p className="text-xs leading-relaxed text-muted">{atlasProvenance[index.provenance]} · checked <time dateTime={architecture.sequenceClaim.checkedOn}>{architecture.sequenceClaim.checkedOn}</time></p>
                <Link href={path + "#claim-" + architecture.sequenceClaimId} prefetch={false} className="inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">Sequence reference</Link>
              </div>
              <RegistryReferences slug={record.slug} identifiers={index.registryIdentifiers ?? []} compact />
              <AtlasRelatedRecords recordSlug={record.slug} />
              {related.length > 0 && <details className="border-t border-rule">
                <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-nitrogen">Related comparisons ({related.length})</summary>
                <ul className="space-y-2 pb-2">
                  {related.map(link => <li key={link.pair} className="min-w-0 text-sm">
                    <Link data-atlas-related={link.aligned ? "aligned" : "side-by-side"} href={`/compare/${link.pair}#comparative-architecture`} prefetch={false} className="inline-flex min-h-11 items-center text-nitrogen underline underline-offset-4">{link.name}</Link>
                    <p className="text-xs text-muted">{link.aligned ? "Residue alignment available" : "Side-by-side architecture"}</p>
                  </li>)}
                </ul>
              </details>}
            </article>
          ),
        };
      })} />
    </article>
  );
}
