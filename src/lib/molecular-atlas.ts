import { registryIdentifiers } from "./registry-identifiers";
import { compounds } from "./catalog";
import { CLASS_META } from "./compound";
import { architectureFor } from "./molecular-architecture";
import { atlasBackbones, atlasFeatures, atlasTopologies, atlasProvenance, type AtlasIndexEntry, type AtlasTopology } from "./atlas-filter";
import { normalizeSearch } from "./search-text";

/** Only approved, resolved architecture diagrams enter the atlas. */
export function molecularAtlas() {
  return compounds.flatMap(record => {
    const architecture = architectureFor(record);
    if (!architecture) return [];
    const family = CLASS_META[record.molecularClass].label;
    const backbone = architecture.tracks.length > 1 ? "multiple" : "single";
    const features = [...new Set(architecture.features.map(feature => feature.kind))];
    // Only filed annotations establish topology; lack of an annotation does not establish linearity.
    const topologies: AtlasTopology[] = [];
    if (architecture.features.some(f => f.kind === "ring" && f.closure === "backbone")) topologies.push("head_to_tail");
    if (architecture.features.some(f => f.kind === "ring" && f.closure !== "backbone")) topologies.push("side_chain");
    if (architecture.features.some(f => f.kind === "bond" && f.from[0] === f.to[0])) topologies.push("intra_disulfide");
    if (architecture.features.some(f => f.kind === "bond" && f.from[0] !== f.to[0])) topologies.push("inter_disulfide");
    if (architecture.features.some(f => f.kind === "conjugate")) topologies.push("external_disulfide");
    if (!topologies.length) topologies.push("unannotated");
    const provenance = architecture.provenance?.revision ?? "reference";
    const index: AtlasIndexEntry = {
      slug: record.slug, family, backbone, features, topologies, provenance, tracks: architecture.tracks,
      registryIdentifiers: registryIdentifiers(record),
      terms: normalizeSearch([
        record.name, record.slug, ...record.aliases, family, atlasBackbones[backbone],
        ...features.map(feature => atlasFeatures[feature]),
        ...topologies.map(topology => atlasTopologies[topology]), atlasProvenance[provenance],
        ...architecture.features.map(feature => feature.label),
        architecture.numbering, architecture.provenance?.form ?? "",
        architecture.molecular.precursorReference?.label ?? "",
        architecture.molecular.count + " residues",
        architecture.molecular.notation ?? "",
      ].join(" ")),
    };
    return [{ record, architecture, index }];
  }).sort((a, b) => a.index.family.localeCompare(b.index.family, "en") ||
    a.record.name.localeCompare(b.record.name, "en"));
}
