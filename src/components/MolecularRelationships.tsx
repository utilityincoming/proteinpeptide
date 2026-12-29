import Link from "next/link";
import { atlasRecordHref } from "@/lib/atlas-view";
import { compounds } from "@/lib/catalog";
import { molecularRelationshipReport, relationshipKinds, type MolecularRelationship } from "@/lib/molecular-relationships";

const { relationships } = molecularRelationshipReport(compounds);
const link = "text-nitrogen underline underline-offset-4";

function Relationship({ edge, recordSlug }: { edge: MolecularRelationship; recordSlug?: string }) {
  const endpoints = [edge.from, edge.to];
  const related = endpoints.filter(endpoint => endpoint.slug !== recordSlug);
  return (
    <li data-molecular-relationship={edge.id} data-relationship-kind={edge.kind} className="border-t border-rule py-3 text-sm first:border-t-0">
      <p className="text-xs font-semibold text-muted">{relationshipKinds[edge.kind]}</p>
      <p className="mt-1 font-semibold">
        {related.map((endpoint, i) => <span key={endpoint.slug}>{i > 0 && " / "}<Link href={`/compounds/${endpoint.slug}#architecture`} prefetch={false} className={link}>{endpoint.name}</Link></span>)}
      </p>
      <p className="mt-1 leading-relaxed text-ink-soft">{edge.summary}</p>
      <ul aria-label="Supporting references" className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs">
        {edge.sources.map(source => <li key={source.slug + "#" + source.claimId}>
          <Link data-relationship-source="" href={`/compounds/${source.slug}#claim-${source.claimId}`} prefetch={false} className={`inline-block py-1 ${link}`}>{source.name} · {source.claimId.replaceAll("-", " ")}</Link>
          <span className="ml-1 text-muted">(<time dateTime={source.checkedOn}>{source.checkedOn}</time>)</span>
        </li>)}
      </ul>
    </li>
  );
}

export function MolecularRelationships({ recordSlug, pairSlug, embedded = false }: { recordSlug?: string; pairSlug?: string; embedded?: boolean }) {
  const edges = relationships.filter(edge => {
    const endpoints = [edge.from.slug, edge.to.slug];
    return (!recordSlug || endpoints.includes(recordSlug)) && (!pairSlug || endpoints.includes(pairSlug));
  });
  if (!edges.length) return null;
  const contents = <>
      <p className="text-sm leading-relaxed text-ink-soft">Selected relationships supported by checked catalog references. Sequence matches, shared reference hormones and assembly membership do not establish chemical, functional or clinical equivalence.</p>
      <ul className="mt-2">{edges.map(edge => <Relationship key={edge.id} edge={edge} recordSlug={pairSlug ? undefined : recordSlug} />)}</ul>
    </>;
  return embedded ? <div>{contents}</div> : (
    <details id="molecular-relationships" className="mt-4 border-t border-rule">
      <summary className="min-h-11 cursor-pointer py-3 font-semibold text-nitrogen">{`Molecular relationships (${edges.length})`}</summary>
      {contents}
    </details>
  );
}

/** Compact atlas traversal; full passages and sources remain in the relationship directory and monographs. */
export function AtlasRelatedRecords({ recordSlug }: { recordSlug: string }) {
  const edges = relationships.filter(edge => edge.from.slug === recordSlug || edge.to.slug === recordSlug);
  if (!edges.length) return null;
  return (
    <details className="border-t border-rule">
      <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-nitrogen">{`Molecular relationships (${edges.length})`}</summary>
      <ul className="space-y-2 pb-2">
        {edges.map(edge => {
          const other = edge.from.slug === recordSlug ? edge.to : edge.from;
          return <li key={edge.id} className="min-w-0 text-sm">
            <a data-atlas-related-record={other.slug} data-atlas-relationship-edge={edge.id} href={atlasRecordHref(other.slug)} className={`inline-flex min-h-11 items-center ${link}`}>{other.name}</a>
            <p className="text-xs text-muted">{relationshipKinds[edge.kind]}</p>
          </li>;
        })}
      </ul>
      <Link href={`/compounds/${recordSlug}#molecular-relationships`} prefetch={false} className={`inline-block py-2 text-xs ${link}`}>Relationship evidence</Link>
    </details>
  );
}
