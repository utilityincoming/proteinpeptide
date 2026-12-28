import { compounds } from "./catalog";
import { CLASS_META } from "./compound";
import { architectureFor } from "./molecular-architecture";
import { atlasBackbones, atlasFeatures, type AtlasIndexEntry } from "./atlas-filter";
import { normalizeSearch } from "./search-text";

/** Only approved, resolved architecture diagrams enter the atlas. */
export function molecularAtlas() {
  return compounds.flatMap(record => {
    const architecture = architectureFor(record);
    if (!architecture) return [];
    const family = CLASS_META[record.molecularClass].label;
    const backbone = architecture.tracks.length > 1 ? "multiple" : "single";
    const features = [...new Set(architecture.features.map(feature => feature.kind))];
    const index: AtlasIndexEntry = {
      slug: record.slug, family, backbone, features,
      terms: normalizeSearch([
        record.name, record.slug, ...record.aliases, family, atlasBackbones[backbone],
        ...features.map(feature => atlasFeatures[feature]),
        ...architecture.features.map(feature => feature.label),
        architecture.numbering,
        architecture.molecular.count + " residues",
        architecture.molecular.notation ?? "",
      ].join(" ")),
    };
    return [{ record, architecture, index }];
  }).sort((a, b) => a.index.family.localeCompare(b.index.family, "en") ||
    a.record.name.localeCompare(b.record.name, "en"));
}
