import Link from "next/link";
import { atlasQueryHref } from "@/lib/atlas-view";
import { registryLabels, type RegistryIdentifier } from "@/lib/registry-identifiers";

export function RegistryReferences({ slug, identifiers, compact = false }: { slug: string; identifiers: readonly RegistryIdentifier[]; compact?: boolean }) {
  if (!identifiers.length) return compact ? null :
    <p className="mt-3 text-sm text-muted">No supported identifier in the checked catalog references. See the cited structural identity passages.</p>;
  const list = <ul aria-label="Registry references" className={compact ? "mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs" : "mt-2 space-y-2 text-sm"}>
    {identifiers.map(id => <li key={id.kind + ":" + id.value} className="min-w-0 [overflow-wrap:anywhere]">
      <Link data-registry-identifier={id.kind + ":" + id.value} href={`/compounds/${slug}#claim-${id.claimId}`} prefetch={false}
        className="inline-block py-1 font-mono text-nitrogen underline underline-offset-4">{registryLabels[id.kind]} {id.value}</Link>
      {!compact && <a data-atlas-registry-lookup={id.kind + ":" + id.value} href={atlasQueryHref(registryLabels[id.kind] + " " + id.value)} className="ml-2 inline-block py-1 text-nitrogen underline underline-offset-4" aria-label={`Find ${registryLabels[id.kind]} ${id.value} in the molecular atlas`}>Find in atlas</a>}
      <span className={compact ? "block text-muted" : "ml-2 text-muted"}>{id.scope}{!compact && <> · checked <time dateTime={id.checkedOn}>{id.checkedOn}</time></>}</span>
    </li>)}
  </ul>;
  return compact ? <div className="mt-2 border-t border-rule pt-2">{list}</div> :
    <details className="mt-4 border-t border-rule">
      <summary className="min-h-11 cursor-pointer py-3 font-semibold text-nitrogen">{`Registry references (${identifiers.length})`}</summary>
      <p className="text-sm text-ink-soft">Identifiers point to cited registry entries; they do not establish chemical or clinical equivalence.</p>
      {list}
    </details>;
}
