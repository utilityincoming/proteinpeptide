import dois from "../src/lib/pubmed-dois.json" with { type: "json" };
import { comparisonModified } from "../src/lib/compare-pairs.ts";
// Run with tsx against the same production projection used by Next.
import { GET as catalog } from "../src/app/catalog.json/route.ts";
import { GET as graphExport } from "../src/app/molecular-graph.json/route.ts";
import { knowledgeGraphReport } from "../src/lib/knowledge-graph.ts";
import { GET as search } from "../src/app/catalog-search/route.ts";
import { compounds } from "../src/lib/catalog.ts";
import { citedClaims, tiersPresent } from "../src/lib/compound.ts";
import { molecularData, identitySources } from "../src/lib/molecular-data.ts";
import { compoundJsonLd } from "../src/lib/structured-data.ts";
import { structuralProvenanceReport } from "../src/lib/structural-provenance-report.ts";
import { registryIdentifiers } from "../src/lib/registry-identifiers.ts";
import { molecularRelationshipReport } from "../src/lib/molecular-relationships.ts";
import { molecularIdentityReport } from "../src/lib/molecular-identity-report.ts";


const exported = new Map((await catalog().json()).compounds.map(c => [c.slug, c]));
const indexed = new Map((await search().json()).map(c => [c.slug, c]));

const errors = [];
const fail = (key, message) => errors.push(`${key}: ${message}`);
const registry = /^(?:https?:\/\/(?:[\w-]+\.)*(?:uniprot\.org|rcsb\.org|pubchem\.ncbi\.nlm\.nih\.gov|gsrs\.ncats\.nih\.gov)(?:\/|$)|(?:UniProt(?:KB)?|PubChem|GSRS|PDB|RCSB)\b)/i;

for (const record of compounds) {
  const claims = citedClaims(record).filter(c => !c.placeholder);
  const data = molecularData(record);
  const sources = identitySources(record);
  const identifiers = registryIdentifiers(record);
  const row = exported.get(record.slug);
  const entry = indexed.get(record.slug);
  if (!row || !entry) {
    fail(record.slug, "record missing from catalog or search");
    continue;
  }
  if (JSON.stringify(entry.registryIdentifiers) !== JSON.stringify(identifiers)) fail(record.slug, "inconsistent registry identifier index");
  if (row.residueCount !== (data.count ?? null) || entry.count !== data.count ||
      row.precursorCount !== data.precursorCount) fail(record.slug, "inconsistent length fields");
  if (JSON.stringify(row.identitySources) !== JSON.stringify(sources.map(c => c.id))) {
    fail(record.slug, "inconsistent identity citations");
  }
  for (const claim of claims) {
    const key = `${record.slug}#${claim.id}`;
    const pmid = claim.source.match(/\bPMID[: ]+(\d+)/)?.[1];
    const pmc = claim.url?.match(/^https:\/\/pmc\.ncbi\.nlm\.nih\.gov\/articles\/(PMC\d+)\/$/)?.[1];
    const fullTextPmids = { PMC33469: "11371646", PMC4925829: "27070352" };
    const linked = pmc ? fullTextPmids[pmc] : claim.url?.match(/^https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)\/?$/)?.[1];
    if (pmid || linked) {
      if (pmid !== linked || !Object.hasOwn(dois, pmid)) fail(key, "unmatched PubMed record");
      const doi = dois[pmid];
      if (doi !== null && !/^10\.\d{4,9}\/\S+$/.test(doi)) fail(key, "invalid DOI");
      const printed = claim.source.match(/\bDOI[: ]+(\S+)/i)?.[1].replace(/\.$/, "");
      if (printed && printed.toLowerCase() !== doi?.toLowerCase()) fail(key, "DOI mismatch");
    }
    const isRegistry = registry.test(claim.url ?? "") || registry.test(claim.source) || /registry lookup/i.test(claim.source);
    if (isRegistry && claim.tier !== "reference") fail(key, "registry record outside REF");
    const text = [claim.text, claim.summary].filter(Boolean).join(" ");
    if (!sources.length && (isRegistry || claim.sequence || claim.identityObservation || /\b(?:sequenc(?:e|ing)|accession|(?:CID|SID)\s*\d+|UniProtKB|PDB entry|UNII|registry ID|GenBank|[OPQ]\d[A-Z0-9]{3}\d)\b/i.test(text))) {
      fail(key, "missing identity source");
    }
    // Precursor lengths and modifications are not whole-molecule counts.
    const precursor = text.match(/precursor length (\d+) amino acids/i);
    if (precursor && data.precursorCount !== Number(precursor[1])) fail(key, "precursor length mismatch");
    const body = text.replace(/precursor length \d+ amino acids/gi, "");
    if (data.count == null && (claim.sequence || /\b\d+[- ](?:amino[- ]acids?|residues?)\b(?! (?:extension|deletion|substitution))/i.test(body))) {
      fail(key, "missing residue count");
    }
  }
  for (const tier of new Set([...tiersPresent(record), ...entry.tiers])) {
    if (!claims.some(c => c.tier === tier)) fail(record.slug, `unsupported cited tier ${tier}`);
  }
}

// Cross-class comparisons render on demand even though they are not indexed.
const sorted = [...compounds].sort((a, b) => a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0);
const pairs = sorted.flatMap((first, i) => sorted.slice(i + 1).map(second => ({
  first, second, slugs: `${first.slug}-vs-${second.slug}`,
})));
for (const { first, second, slugs } of pairs) {
  const graph = compoundJsonLd(first, second)["@graph"];
  const medical = graph.find(n => n["@type"] === "MedicalWebPage");
  if (medical?.lastReviewed !== [first.lastReviewed, second.lastReviewed].sort().at(-1)) {
    fail(slugs, "inconsistent medical review date");
  }
  const article = graph.find(n => n["@type"] === "Article");
  if (!article?.dateModified || article.dateModified !== comparisonModified(first, second)) {
    fail(slugs, "missing or inconsistent Article.dateModified");
  }
}
const graphReport = knowledgeGraphReport(compounds);
for (const issue of graphReport.errors) fail("knowledge graph", issue);
if (!graphReport.errors.length) {
  const graphResponse = graphExport();
  if (graphResponse.headers.get("X-Robots-Tag") !== "noindex" || JSON.stringify(await graphResponse.json()) !== JSON.stringify(graphReport.graph))
    fail("knowledge graph", "inconsistent dataset response");
}
console.log(`Knowledge graph: ${graphReport.graph.summary.nodeCount} nodes and ${graphReport.graph.summary.edgeCount} edges.`);
const structural = structuralProvenanceReport(compounds);
for (const issue of structural.errors) fail("structural provenance", issue);
const relationships = molecularRelationshipReport(compounds);
for (const issue of relationships.errors) fail("molecular relationships", issue);
console.log(`Registry references: ${compounds.filter(record => registryIdentifiers(record).length).length} records with checked identifiers, ${compounds.reduce((n, record) => n + registryIdentifiers(record).length, 0)} references.`);
console.log(`Molecular relationships: ${relationships.relationships.length} checked edges.`);
const identities = molecularIdentityReport(compounds);
for (const issue of identities.errors) fail("molecular identity", issue);
console.log(`Molecular identity: ${identities.normalizedNames} normalized names, ${identities.mappedPrecursors} mapped precursors, ${identities.parentPrecursors} separately cited parent precursors.`);
console.log(`Structural coverage: ${structural.illustrated} diagrams, ${structural.sourceVerified} detailed provenance records.`);
console.log(`Checked ${compounds.length} records and ${pairs.length} pairs. ${errors.length} issues.`);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
}
