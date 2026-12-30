import { backboneReviews } from "./backbone-reviews";
import type { Compound } from "./compound";
import { architectureFor, architecturePilot, architectureExpansion, architectureCoverage, architectureProvenance, architectureChemistry, architectureNamed, architectureTherapeutic, architectureMature, architectureNeurotrophic, architectureFgf, architectureIgfbp, architectureGlobin, architectureRedox, architectureCarrier, architectureHematopoietic, architectureCardiac, architectureRegulatory, architectureIdentity } from "./molecular-architecture";
import { insulinParentClaim, structuralEvidence, structuralEvidenceFor, structuralReviewQueue } from "./structural-provenance";

/** Deterministic, offline editorial inventory. No fabricated freshness or live-source health check. */
export function structuralProvenanceReport(records: readonly Compound[]) {
  const errors: string[] = [];
  const catalog = new Map(records.map(record => [record.slug, record]));
  const cohorts = [architecturePilot, architectureExpansion, architectureCoverage, architectureProvenance, architectureChemistry, architectureNamed, architectureTherapeutic, architectureMature, architectureNeurotrophic, architectureFgf, architectureIgfbp, architectureGlobin, architectureRedox, architectureCarrier, architectureHematopoietic, architectureCardiac, architectureRegulatory, architectureIdentity];
  const registered = new Set<string>();
  for (const cohort of cohorts) {
    for (const slug of Object.keys(cohort)) {
      if (registered.has(slug)) errors.push(`${slug}: duplicate architecture cohort`);
      registered.add(slug);
      const record = catalog.get(slug);
      if (!record || !architectureFor(record)) errors.push(`${slug}: registered architecture does not resolve`);
    }
  }
  const parent = catalog.get("insulin");
  const parentArchitecture = parent && architectureFor(parent);
  if (!parentArchitecture || parentArchitecture.sequenceClaim.id !== insulinParentClaim ||
      parentArchitecture.tracks.map(track => track.residues.length).join("/") !== "21/30") {
    errors.push("insulin: mature parent backbone reference does not resolve");
  }
  for (const [slug, entry] of Object.entries(structuralEvidence)) {
    const record = catalog.get(slug);
    if (!record || !(Object.hasOwn(architectureProvenance, slug) || Object.hasOwn(architectureChemistry, slug) || Object.hasOwn(architectureNamed, slug) || Object.hasOwn(architectureTherapeutic, slug) || Object.hasOwn(architectureMature, slug) || Object.hasOwn(architectureNeurotrophic, slug) || Object.hasOwn(architectureFgf, slug) || Object.hasOwn(architectureIgfbp, slug) || Object.hasOwn(architectureGlobin, slug) || Object.hasOwn(architectureRedox, slug) || Object.hasOwn(architectureCarrier, slug) || Object.hasOwn(architectureHematopoietic, slug) || Object.hasOwn(architectureCardiac, slug) || Object.hasOwn(architectureRegulatory, slug) || Object.hasOwn(architectureIdentity, slug)) || !structuralEvidenceFor(record))
      errors.push(`${slug}: reviewed structural source lacks a matching record and architecture`);
    const url = new URL(entry.claim.url!);
    const hasVersion = url.searchParams.has("version");
    if ((entry.revision === "registry") !== (["pubchem.ncbi.nlm.nih.gov", "rest.uniprot.org", "www.rcsb.org", "gsrs.ncats.nih.gov"].includes(url.hostname) || (url.hostname === "precision.fda.gov" && url.pathname.startsWith("/ginas/app/ui/substances/")))) errors.push(`${slug}: registry designation is inconsistent`);
    if ((entry.revision === "versioned") !== hasVersion) errors.push(`${slug}: source revision designation is inconsistent`);
    if (!entry.claim.checkedOn || !entry.claim.locator.label || !entry.form) errors.push(`${slug}: missing provenance metadata`);
  }
  for (const slug of Object.keys(backboneReviews)) {
    const record = catalog.get(slug);
    if (!record || !registered.has(slug) || !architectureFor(record)?.provenance)
      errors.push(`${slug}: backbone review does not resolve`);
  }
  const queue = Object.entries(structuralReviewQueue).map(([slug, reason]) => {
    if (!catalog.has(slug) || registered.has(slug)) errors.push(`${slug}: stale structural review queue entry`);
    return { slug, reason };
  });
  const rows = records.map(record => {
    const architecture = architectureFor(record);
    const evidence = architecture?.provenance;
    return {
      slug: record.slug,
      status: evidence ? "source-verified" : architecture ? "previously-reviewed" :
        Object.hasOwn(structuralReviewQueue, record.slug) ? "queued" : "not-illustrated",
      ...(architecture && {
        cohort: architecture.cohort,
        residues: architecture.molecular.count,
        sequenceClaim: architecture.sequenceClaimId,
        checkedOn: architecture.sequenceClaim.checkedOn,
        source: architecture.sequenceClaim.locator?.url ?? architecture.sequenceClaim.url,
        massClaim: architecture.massClaimId,
      }),
      ...(evidence && { form: evidence.form, basis: evidence.basis.kind, revision: evidence.revision,
        ...("review" in evidence
          ? { passage: evidence.review.passage, reviewSource: evidence.review.url, reviewedOn: evidence.review.checkedOn }
          : { sourceDate: evidence.claim.date, passage: evidence.claim.locator.label }),
        massSource: evidence.massUrl,
        ...(evidence.basis.kind === "insulin_delta" && { parentClaim: `insulin#claim-${insulinParentClaim}` }) }),
    };
  });
  return {
    records: records.length,
    illustrated: rows.filter(row => row.status === "source-verified" || row.status === "previously-reviewed").length,
    sourceVerified: rows.filter(row => row.status === "source-verified").length,
    queue, rows, errors,
  };
}
