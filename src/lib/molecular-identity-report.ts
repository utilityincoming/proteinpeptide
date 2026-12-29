import type { Compound } from "./compound";
import { architectureFor } from "./molecular-architecture";
import { molecularData } from "./molecular-data";
import { normalizeSearch } from "./search-text";

/** Offline cross-check of the existing identity projections, not a renewed source review. */
export function molecularIdentityReport(records: readonly Compound[]) {
  const errors: string[] = [];
  const names = new Map<string, string>();
  let illustrated = 0;
  let mappedPrecursors = 0;
  let parentPrecursors = 0;
  let reportedPrecursors = 0;
  for (const record of records) {
    const fail = (message: string) => errors.push(record.slug + ": " + message);
    for (const name of [record.name, record.slug, ...record.aliases]) {
      const key = normalizeSearch(name);
      if (!key || name !== name.trim()) fail("empty or untrimmed molecular name");
      const other = names.get(key);
      if (other && other !== record.slug) fail("normalized name also identifies " + other + ": " + name);
      names.set(key, record.slug);
    }
    const molecular = molecularData(record);
    const architecture = architectureFor(record);
    if (!architecture) {
      fail("no resolved molecular architecture");
      continue;
    }
    illustrated++;
    const { tracks, sequenceClaim, provenance } = architecture;
    const count = tracks.reduce((sum, track) => sum + track.residues.length, 0);
    const sequenceUrl = sequenceClaim.locator?.url ?? sequenceClaim.url;
    if (count !== molecular.count || molecular.countSource?.url !== sequenceUrl ||
        molecular.sequenceSource?.url !== sequenceUrl || !sequenceClaim.checkedOn)
      fail("displayed backbone lacks a consistent checked count and sequence reference");
    if (new Set(tracks.map(track => track.name)).size !== tracks.length || tracks.some(track => !track.name.trim() || !track.residues.length))
      fail("empty or duplicate displayed chain identity");
    const precursor = molecular.precursorReference;
    if (molecular.precursorCount !== undefined && !precursor) fail("precursor count lacks a checked scope reference");
    if (precursor) {
      const claim = record.claims.find(c => c.id === precursor.claimId);
      if (!claim || claim.tier !== "reference" || claim.placeholder || !claim.checkedOn ||
          precursor.source.url !== (claim.locator?.url ?? claim.url) || precursor.count !== molecular.precursorCount)
        fail("precursor reference is inconsistent");
      if (precursor.kind === "parent_protein") parentPrecursors++;
      else if (precursor.kind === "mapped_precursor") mappedPrecursors++;
      else reportedPrecursors++;
    }
    if (provenance?.basis.kind === "mature_chain") {
      const { count: filedCount, start, end, precursorCount } = provenance.basis;
      if (precursor?.kind !== "mapped_precursor" || precursor.count !== precursorCount ||
          count !== filedCount || end - start + 1 !== count || start < 1 || end > precursorCount)
        fail("mature-chain coordinates and precursor count disagree");
    } else if (precursor?.kind === "mapped_precursor") fail("mapped precursor has no checked chain basis");
    if (provenance?.basis.kind === "registry_chains" && precursor && precursor.kind !== "parent_protein")
      fail("product-chain precursor must be explicitly scoped to its parent protein");
  }
  return { records: records.length, illustrated, normalizedNames: names.size, mappedPrecursors, parentPrecursors, reportedPrecursors, errors };
}
