import { molecularAtlas } from "./molecular-atlas";
import { molecularRelationshipReport, relationshipKinds } from "./molecular-relationships";
import { atlasComparisonPairs } from "./comparison-architecture";
import type { Compound } from "./compound";
import { formBases, type FormBasis, type FormDataset, type FormRow, type FormSource } from "./form-model";

type AtlasEntry = ReturnType<typeof molecularAtlas>[number];

function source(record: Compound, id: string): FormSource {
  const claim = record.claims.find(item => item.id === id && item.tier === "reference" && !item.placeholder && item.url && item.checkedOn);
  if (!claim?.url || !claim.checkedOn) throw new Error("Unresolved molecular form source " + record.slug + "#" + id);
  return { claimId: id, label: claim.source, url: claim.url, date: claim.date, checkedOn: claim.checkedOn, scope: claim.scope, locator: claim.locator };
}

export function formRow({ record, architecture, index }: AtlasEntry): FormRow {
  const provenance = architecture.provenance;
  const basis = provenance?.basis;
  const precursor = architecture.molecular.precursorReference;
  const chains = architecture.tracks.map(track => ({ name: track.name, residues: track.residues.length }));
  const residueCount = chains.reduce((n, chain) => n + chain.residues, 0);
  let mapping: FormRow["mapping"];
  if (basis?.kind === "mature_chain") {
    if (basis.end - basis.start + 1 !== residueCount || basis.start < 1 || basis.end > basis.precursorCount ||
      precursor?.kind !== "mapped_precursor" || precursor.count !== basis.precursorCount) throw new Error("Inconsistent mature chain mapping " + record.slug);
    mapping = { start: basis.start, end: basis.end, precursorCount: basis.precursorCount, source: source(record, basis.boundaryClaimId) };
  }
  // Only a mass resolved by the checked architecture is projected. Do not infer a proteoform mass from residue count.
  const mass = architecture.massClaim && architecture.molecular.weight !== undefined
    ? { value: architecture.molecular.weight, source: source(record, architecture.massClaim.id) }
    : undefined;
  return {
    slug: record.slug, name: record.name, aliases: record.aliases, family: index.family,
    form: provenance?.form, basis: basis?.kind ?? "earlier_reference", numbering: architecture.numbering,
    chains, residueCount, sequenceSource: source(record, architecture.sequenceClaimId),
    ...(precursor && { precursor: { count: precursor.count, kind: precursor.kind, label: precursor.label, source: source(record, precursor.claimId) } }),
    ...(mapping && { mapping }),
    ...(basis?.kind === "insulin_delta" && { insulinEdits: basis.changes.map(change => ({ ...change })) }),
    ...(basis?.kind === "cysteine_conjugate" && { attachedGroup: basis.attached }),
    ...(mass && { mass }),
    notes: architecture.features.flatMap(feature => feature.kind === "note" ? [{ label: feature.label, source: source(record, feature.claimId) }] : []),
  };
}

export function molecularFormDataset(entries = molecularAtlas()): FormDataset {
  const records = entries.map(formRow).sort((a, b) => a.name.localeCompare(b.name, "en") || a.slug.localeCompare(b.slug, "en"));
  const bySlug = new Map(entries.map(entry => [entry.record.slug, entry.record]));
  const report = molecularRelationshipReport(entries.map(entry => entry.record));
  if (report.errors.length) throw new Error("Molecular form relationship integrity: " + report.errors.join("; "));
  const comparisons = atlasComparisonPairs();
  const relationships = report.relationships.map(relationship => {
    const pair = comparisons.find(({ first, second }) => (first.slug === relationship.from.slug && second.slug === relationship.to.slug) ||
      (second.slug === relationship.from.slug && first.slug === relationship.to.slug));
    return { from: relationship.from.slug, to: relationship.to.slug, label: relationshipKinds[relationship.kind],
      summary: relationship.summary, sources: relationship.sources.map(ref => ({ slug: ref.slug, source: source(bySlug.get(ref.slug)!, ref.claimId) })),
      ...(pair && { comparisonPath: "/compare/" + pair.slugs + "#comparative-architecture" }) };
  });
  return { schemaVersion: 1, recordCount: records.length, records, relationships,
    bases: (Object.keys(formBases) as FormBasis[]).map(basis => ({ basis, records: records.filter(row => row.basis === basis).length })),
  };
}
