import { molecularAtlas } from "./molecular-atlas";
import { chemistryCategories, type ChemistryCategory, type ChemistryDataset, type ChemistryObservation, type ChemistryPosition, type ChemistryRecord, type ChemistrySource } from "./chemistry-model";

const standardTokens = new Set("ACDEFGHIKLMNPQRSTVWY");
type AtlasEntry = ReturnType<typeof molecularAtlas>[number];
type Feature = AtlasEntry["architecture"]["features"][number];

function markerCategories(label: string): ChemistryCategory[] {
  const categories: ChemistryCategory[] = [];
  // Classify only explicit annotation labels from the filed architecture; never infer a bond from residue identity.
  if (/^(?:Filed )?Interchain (?:disulfide )?site\b/i.test(label)) categories.push("interchain_site");
  if (/^(?:Filed |Predicted )?(?:N-linked|O-linked|partial O-linked hydroxylysine|glycosylation) site\b/i.test(label)) categories.push("glycosylation");
  if (/^(?:Phosphorylation|Acetylation\/phosphorylation) (?:site|annotation)/i.test(label)) categories.push("phosphorylation");
  if (/^(?:C\d+ (?:fatty acid|fatty diacid|diacid)|Fatty diacid linker|Lipid linker|Palmitoyl group|Maleimidopropionyl group|Filed N-terminal PEG attachment)\b/i.test(label)) categories.push("conjugation");
  if (/^(?:[NC]-terminal (?!PEG)|N-acetyl(?:ated|[- ]site|[- ]D)|Covalent N-terminal acetyl|Free C-terminal|N-ethyl prolinamide|D-alaninamide|Azaglycinamide|Threoninol|Pyroglutamate|Acetylation\/phosphorylation annotations)/i.test(label)) categories.push("terminal");
  return categories;
}

function observationCategories(feature: Feature): ChemistryCategory[] {
  switch (feature.kind) {
    case "bond": return [feature.from[0] === feature.to[0] ? "intra_disulfide" : "inter_disulfide"];
    case "ring": return [feature.closure === "backbone" ? "head_to_tail" : "side_chain"];
    case "conjugate": return ["conjugation"];
    case "marker": return markerCategories(feature.label);
    case "note": return [];
  }
}

export function chemistryRecord({ record, architecture, index }: AtlasEntry): ChemistryRecord {
  const position = ([chain, residue]: readonly [number, number]): ChemistryPosition => ({
    chain: architecture.tracks[chain].name, position: residue,
  });
  const observations: ChemistryObservation[] = [];
  for (const feature of architecture.features) {
    const positions = feature.kind === "bond" || feature.kind === "ring" ? [position(feature.from), position(feature.to)] :
      feature.kind === "marker" || feature.kind === "conjugate" ? [position(feature.at)] : [];
    for (const category of observationCategories(feature)) observations.push({
      category, label: feature.label, claimId: feature.claimId, positions, format: "annotation",
    });
  }

  // Nonstandard tokens are counted from the validated displayed chains, not from a title or a mass difference.
  const tokenPositions = new Map<string, ChemistryPosition[]>();
  for (const track of architecture.tracks) track.residues.forEach((token, i) => {
    if (!standardTokens.has(token)) {
      const positions = tokenPositions.get(token) ?? [];
      positions.push({ chain: track.name, position: i + 1 });
      tokenPositions.set(token, positions);
    }
  });
  for (const [token, positions] of tokenPositions) observations.push({
    category: "nonstandard", label: token, token, claimId: architecture.sequenceClaimId, positions, format: "token",
  });

  // Only literal terminal notation is projected; no unfiled caps or free ends are assumed.
  // The separately attached L-cysteine is not the end of the peptide backbone.
  const notation = architecture.provenance?.basis.kind === "cysteine_conjugate"
    ? architecture.molecular.notation?.replace(/\.H-Cys-OH$/, "") : architecture.molecular.notation;
  if (notation && architecture.tracks.length === 1 && !architecture.features.some(feature => feature.kind === "ring" && feature.closure === "backbone")) {
    const track = architecture.tracks[0];
    const prefixes = [["Ac-", "N-terminal acetyl notation"], ["H-", "N-terminal H notation"]] as const;
    const suffixes = [["-NH2", "C-terminal amide notation"], ["-NH-Et", "C-terminal ethylamide notation"], ["-OH", "C-terminal carboxyl notation"]] as const;
    for (const [token, label] of prefixes) if (notation.startsWith(token)) observations.push({
      category: "terminal", label, token, claimId: architecture.sequenceClaimId, positions: [{ chain: track.name, position: 1 }], format: "notation",
    });
    for (const [token, label] of suffixes) if (notation.endsWith(token)) observations.push({
      category: "terminal", label, token, claimId: architecture.sequenceClaimId, positions: [{ chain: track.name, position: track.residues.length }], format: "notation",
    });
  }
  const notes = architecture.features.flatMap(feature => feature.kind === "note" ? [{ label: feature.label, claimId: feature.claimId }] : []);
  const ids = new Set([...observations.map(item => item.claimId), ...notes.map(item => item.claimId), architecture.sequenceClaimId]);
  const sources: ChemistrySource[] = [...ids].map(id => {
    const claim = record.claims.find(item => item.id === id && item.tier === "reference" && !item.placeholder && item.url && item.checkedOn);
    if (!claim?.url || !claim.checkedOn) throw new Error("Unresolved chemistry source " + record.slug + "#" + id);
    return { id, source: claim.source, url: claim.url, date: claim.date, checkedOn: claim.checkedOn, scope: claim.scope, locator: claim.locator };
  });
  return { slug: record.slug, name: record.name, aliases: record.aliases, family: index.family,
    numbering: architecture.numbering, form: architecture.provenance?.form, chainCount: architecture.tracks.length,
    residueCount: architecture.tracks.reduce((sum, track) => sum + track.residues.length, 0),
    observations, notes, sources };
}

export function chemistryDataset(entries = molecularAtlas()): ChemistryDataset {
  const records = entries.map(chemistryRecord).sort((a, b) => a.name.localeCompare(b.name, "en") || a.slug.localeCompare(b.slug, "en"));
  return { schemaVersion: 1, recordCount: records.length, records,
    categories: (Object.keys(chemistryCategories) as ChemistryCategory[]).map(category => ({
      category, records: records.filter(record => record.observations.some(item => item.category === category)).length,
    })),
  };
}
