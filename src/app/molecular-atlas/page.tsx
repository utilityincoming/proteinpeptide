import { CinemaStrip } from "@/components/CinemaDiscovery";
import Link from "next/link";
import { compounds } from "@/lib/catalog";
import { graphPath, knowledgeGraph } from "@/lib/knowledge-graph";
import { AtlasCard } from "./AtlasCard";
import { AtlasRelatedRecords, MolecularRelationships } from "@/components/MolecularRelationships";
import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { backboneLayout } from "@/lib/backbone-layout";
import { atlasComparisonPairs, atlasRelatedComparisons } from "@/lib/comparison-architecture";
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
      <CinemaStrip />
      <AtlasDirectory motifComparisons={comparisons.map(pair => ({ first: pair.first.slug, second: pair.second.slug, pair: pair.slugs }))} panels={{
        "atlas-comparisons": <div>
          <p className="mb-3 text-sm text-muted">{comparisons.length} reviewed comparative architecture panels.</p>
        <nav aria-label="Illustrated comparisons">
          {families.map(family => (
            <section key={family} className="mt-4 first:mt-0">
              <h3 className="font-serif text-xl">{CLASS_META[family].label}</h3>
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
        </div>,
        "molecular-chemistry": <MolecularChemistryExplorer />,
        "molecular-forms": <MolecularFormExplorer />,
        "molecular-relationships": <MolecularRelationships embedded />,
        "knowledge-graph": <div className="text-sm">
        <p className="mt-1 leading-relaxed text-ink-soft">Version {graph.schemaVersion} · {graph.summary.nodeCount} nodes and {graph.summary.edgeCount} edges from the checked catalog. Class membership is an editorial filing category; biological relationships are limited to the explicitly filed references.</p>
        <a href={graphPath} download="molecular-graph.json" className="inline-flex min-h-11 items-center font-semibold text-nitrogen underline underline-offset-4">Download graph (JSON)</a>
        <KnowledgeGraphExplorer />
        </div>,
      }} entries={entries.map(({ record, architecture, index }, position) => {
        const { tracks, features, numbering, provenance, molecular, sequenceClaim, sequenceClaimId } = architecture;
        const height = index.topologies.includes("head_to_tail") ? 172 : backboneLayout(architecture).height;
        return {
          ...index,
          name: record.name,
          card: (
            <AtlasCard index={index} name={record.name} architecture={{ tracks, features, height }}
              numbering={numbering} form={provenance?.form} parent={molecular.precursorReference}
              checkedOn={provenance && "review" in provenance ? provenance.review.checkedOn : sequenceClaim.checkedOn} sequenceClaimId={sequenceClaimId}
              related={relationships.get(record.slug) ?? []} eager={position < 6}>
              <AtlasRelatedRecords recordSlug={record.slug} />
            </AtlasCard>
          ),
        };
      })} />
    </article>
  );
}
