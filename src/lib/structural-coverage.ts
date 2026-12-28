import { architectureFor } from "./molecular-architecture";
import { CLASS_META, citedClaims, type Compound } from "./compound";
import { molecularData } from "./molecular-data";
import { structuralProvenanceReport } from "./structural-provenance-report";

export const coverageLanes = {
  illustrated: { label: "Illustrated", next: "Retain the existing architecture and claim gates." },
  notation_review: { label: "1 · Filed residue notation", next: "Review the complete molecule-specific sequence, terminal chemistry, source form and any cited links before registering a new architecture." },
  peptide_identity_review: { label: "2 · Peptide identity source", next: "Review a molecule-specific label or registry chemical name for complete sequence, nonstandard residues, terminal groups, links and free-peptide mass basis. A mass or formula is not a sequence." },
  mapped_protein_review: { label: "3 · Filed protein coordinates", next: "Verify accession, isoform, complete sequence and exact mature chain boundaries; distinguish a displayed chain from an assembly, processing product or precursor." },
  protein_identity_review: { label: "4 · Protein identity only", next: "Establish the target protein form and mature chain coordinates before extracting a sequence; a gene or full precursor accession is insufficient." },
  product_form_review: { label: "5 · Product-specific form", next: "Resolve the exact therapeutic product, recombinant chain, fusion, conjugate or glycoform against its own label and sequence evidence, not merely the native protein." },
  scope_review: { label: "6 · Identity or interpretation scope", next: "Resolve or explicitly constrain the named molecule and the source's evidentiary scope before illustration. Do not turn a prediction into an experimentally established structure." },
  manual_review: { label: "7 · Manual evidence review", next: "Resolve a checked, molecule-specific reference and complete its scope before assigning a review cohort." },
} as const;

export type CoverageLane = keyof typeof coverageLanes;

const scopeReview: Readonly<Record<string, string>> = {
  "tb-500": "The filed notation is the seven-residue acetylated fragment only; do not substitute full thymosin beta-4 or an unspecified marketed product.",
  calcitonin: "The filed registry describes salmon calcitonin only; verify the species and molecule-specific chain, not human calcitonin.",
  humanin: "Preserve the reported predicted reading-frame sequence and the filed PNAS correction; establish the precise scope rather than asserting a resolved structure.",
  shlp2: "The filed study maps a predicted mitochondrial reading-frame sequence; preserve that evidentiary scope.",
};

const productReview: Readonly<Record<string, string>> = {
  epo: "Distinguish the filed human EPO protein entry from a specific recombinant epoetin or glycoform.",
  filgrastim: "Resolve recombinant filgrastim against its product-specific sequence rather than assuming the native CSF3 entry is identical.",
  "interferon-alfa": "Resolve the specific interferon alfa product and subtype; do not extend the IFNA2 entry to an entire product family.",
  darbepoetin: "The filed label describes a residue count and carbohydrate chains, not a complete sequence; verify the precise modified product.",
  pegfilgrastim: "The filed label identifies a PEG conjugate; verify its attachment and molecule-specific backbone rather than assuming an unmodified chain.",
  palifermin: "The filed FGF7 reference records precursor length; resolve the therapeutic construct and its boundaries.",
  becaplermin: "The filed PDGFB reference records precursor length; resolve the therapeutic chain and documented assembly.",
  "interferon-beta": "The filed IFNB1 entry records precursor length; specify the product or native chain and the exact scope.",
  dulaglutide: "The filed label identifies a two-chain fusion; establish the complete construct, chain boundaries and supported links rather than extracting only a GLP-1 segment.",
};

type SourceKind = "uniprot" | "pubchem" | "label" | "paper" | "other";

function sourceKind(url: string): SourceKind {
  const host = new URL(url).hostname.toLowerCase();
  if (host === "www.uniprot.org" || host === "uniprot.org") return "uniprot";
  if (host === "pubchem.ncbi.nlm.nih.gov") return "pubchem";
  if (host === "dailymed.nlm.nih.gov" || host === "www.accessdata.fda.gov" || host === "accessdata.fda.gov") return "label";
  if (["pubmed.ncbi.nlm.nih.gov", "pmc.ncbi.nlm.nih.gov", "doi.org", "www.pnas.org"].includes(host)) return "paper";
  return "other";
}

function secureUrl(value?: string) {
  if (!value) return;
  try {
    const url = new URL(value);
    if (url.protocol === "https:") return url.href;
  } catch { /* Malformed or absent references are not review leads. */ }
}

/** Existing checked reference claims are leads for editorial review, not newly checked sources. */
function checkedReferences(record: Compound) {
  return citedClaims(record).flatMap(claim => {
    const base = secureUrl(claim.url);
    if (claim.tier !== "reference" || claim.placeholder || !claim.checkedOn || !base) return [];
    const url = secureUrl(claim.locator?.url) ?? base;
    return [{ claim, source: { id: claim.id, kind: sourceKind(base), url, checkedOn: claim.checkedOn, scope: claim.scope ?? claim.locator?.label } }];
  });
}

export function structuralCoverageRow(record: Compound) {
  const architecture = architectureFor(record);
  const molecular = molecularData(record);
  const references = checkedReferences(record);
  const notation = molecular.notation?.trim();
  const exactFiledNotation = !!(notation && (molecular.tokens?.length || molecular.chains.length) &&
    references.some(({ claim, source }) => source.url === secureUrl(molecular.sequenceSource?.url) &&
      (claim.sequence === notation || claim.text.includes("The sequence recorded there is " + notation + "."))));
  // These are the ranges stated in a checked UniProt reference, not extracted
  // sequences, independently validated chain boundaries, or inferred topology.
  const coordinates = references.flatMap(({ claim, source }) =>
    source.kind === "uniprot" ? [...claim.text.matchAll(/\bpositions (\d+)[–-](\d+)/g)].flatMap(match => {
      const start = Number(match[1]), end = Number(match[2]);
      return start > 0 && end >= start ? [{ claimId: claim.id, start, end }] : [];
    }) : []);
  let lane: CoverageLane;
  let detail: string | undefined;
  if (architecture) lane = "illustrated";
  else if (Object.hasOwn(scopeReview, record.slug)) { lane = "scope_review"; detail = scopeReview[record.slug]; }
  else if (Object.hasOwn(productReview, record.slug)) { lane = "product_form_review"; detail = productReview[record.slug]; }
  else if (exactFiledNotation) lane = "notation_review";
  else if (notation) lane = "manual_review";
  else if (record.kind === "peptide" && references.some(({ source }) => source.kind === "pubchem")) lane = "peptide_identity_review";
  else if (record.kind === "protein" && coordinates.length) lane = "mapped_protein_review";
  else if (record.kind === "protein" && references.some(({ source }) => source.kind === "uniprot")) lane = "protein_identity_review";
  else lane = "manual_review";
  return {
    slug: record.slug, name: record.name, family: record.molecularClass, lane, detail,
    ...(architecture && { cohort: architecture.cohort }),
    filedCount: molecular.count, countBasis: molecular.count === undefined ? undefined : molecular.countBasis,
    precursorCount: molecular.precursorCount, filedMass: molecular.weight,
    exactFiledNotation, coordinates,
    sources: references.map(({ source }) => source),
  };
}

export function structuralCoverageReport(records: readonly Compound[]) {
  const provenance = structuralProvenanceReport(records);
  const rows = records.map(structuralCoverageRow).sort((a, b) => a.slug.localeCompare(b.slug, "en"));
  const lanes = Object.fromEntries(Object.keys(coverageLanes).map(lane => [lane, rows.filter(row => row.lane === lane).length])) as Record<CoverageLane, number>;
  const families = Object.entries(CLASS_META).map(([family, meta]) => {
    const entries = rows.filter(row => row.family === family);
    return { family, label: meta.label, records: entries.length, illustrated: entries.filter(row => row.lane === "illustrated").length };
  }).filter(family => family.records > 0);
  const errors = [...provenance.errors];
  if (new Set(rows.map(row => row.slug)).size !== rows.length) errors.push("Duplicate catalog slug in structural coverage inventory.");
  if (lanes.illustrated !== provenance.illustrated) errors.push("Architecture and provenance coverage totals disagree.");
  return { records: rows.length, illustrated: lanes.illustrated, unillustrated: rows.length - lanes.illustrated, lanes, families, rows, errors };
}
