import assert from "node:assert/strict";
import test from "node:test";
import { GET as catalogSearch } from "../app/catalog-search/route";
import { GET as evidenceCsvRoute } from "../app/compounds/[slug]/evidence.csv/route";
import { GET as evidenceJsonRoute } from "../app/compounds/[slug]/evidence.json/route";
import { compounds, getCompound } from "./catalog";
import { emptyFilters, filterKeys, hiddenByRange, readFilters, searchCatalog, type SearchEntry } from "./catalog-search";
import { clinicalClaims, clinicalCsv } from "./clinical-research";
import { comparisonProfile } from "./comparison-profile";
import { comparisonRows } from "./comparison-rows";
import { citedClaims, type Claim, type Compound } from "./compound";
import { toCsv } from "./csv";
import { auditRecords, claimIdentifier, inventory, isIsoDate } from "./evidence-audit";
import { claimCitation, evidenceExport } from "./evidence-export";
import { facetHeaders, facetParams } from "./facets";
import { guides } from "./guides";
import { chainMass, massBasis } from "./mass-basis";
import { guideChangelog, recordChangelog } from "./methodology";
import { molecularData } from "./molecular-data";

const asOf = "2026-12-28";

const claim: Claim = {
  id: "study", tier: "clinical", text: "A finding.", limitation: "A limit.",
  source: "Author et al., Journal. PMID 12345678.", date: "2024-05",
  url: "https://pubmed.ncbi.nlm.nih.gov/12345678/", checkedOn: "2026-12-01",
};
const record: Compound = {
  slug: "sample", name: "Sample", aliases: [], kind: "peptide", molecularClass: "named",
  part: "research_peptides", market: "research_use_only", overview: "Sample.",
  lastReviewed: "2026-12-10", claims: [claim],
};
const codes = (change: Partial<Compound>, severity = "error") =>
  auditRecords([{ ...record, ...change }], asOf).filter(i => i.severity === severity).map(i => i.code);
const claimCodes = (change: Partial<Claim>, severity = "error") => codes({ claims: [{ ...claim, ...change }] }, severity);

test("the filed catalog passes every evidence rule", () => {
  assert.deepEqual(auditRecords(compounds, asOf).filter(issue => issue.severity === "error"), []);
  assert.deepEqual(auditRecords(compounds, asOf).filter(issue => issue.code === "status-source"), []);
  assert.deepEqual(codes({}), []);
});

test("citations need a secure URL and a recognized identifier", () => {
  assert.ok(claimCodes({ url: undefined }).includes("citation-url"));
  assert.ok(claimCodes({ url: "http://pubmed.ncbi.nlm.nih.gov/12345678/" }).includes("citation-url"));
  assert.ok(claimCodes({ url: "not a link" }).includes("citation-url"));
  assert.ok(claimCodes({ locator: { label: "Table", url: "javascript:void 0" } }).includes("citation-url"));
  assert.deepEqual(claimCodes({ source: "Some page", url: "https://example.com/page" }), ["citation-id"]);
  for (const [source, url, expected] of [
    ["Paper", "https://doi.org/10.1000/abc.12", "DOI 10.1000/abc.12"],
    ["UniProtKB P01308", "https://www.uniprot.org/uniprotkb/P01308/entry", "UniProt P01308"],
    ["PDB FASTA", "https://www.rcsb.org/fasta/entry/8X85/display", "PDB 8X85"],
    ["FDA GSRS", "https://precision.fda.gov/ginas/app/ui/substances/42c718a0-c299-4e98-a5e1-2c46758395f8", "GSRS 42c718a0-c299-4e98-a5e1-2c46758395f8"],
    ["FDA GSRS UNII", "https://precision.fda.gov/ginas/app/ui/substances/2MS130CE0A", "GSRS UNII 2MS130CE0A"],
    ["PubChem protein", "https://pubchem.ncbi.nlm.nih.gov/protein/P01270", "PubChem protein P01270"],
    ["PubChem CID 219042. Registry lookup.", "https://pubchem.ncbi.nlm.nih.gov/compound/219042", "PubChem CID 219042"],
    ["FDA notice", "https://www.federalregister.gov/documents/2013/03/04/2013-04827/determination", "Federal Register 2013-04827"],
    ["openFDA, BLA 103132", "https://api.fda.gov/drug/drugsfda.json?search=application_number:BLA103132", "FDA application BLA103132"],
  ]) assert.equal(claimIdentifier({ source, url }), expected);
  for (const item of compounds.flatMap(citedClaims)) assert.ok(claimIdentifier(item), item.id);
});

test("tiers, status and research-use flags stay consistent", () => {
  assert.ok(claimCodes({ tier: "CLIN" as Claim["tier"] }).includes("tier"));
  assert.deepEqual(codes({ market: "approved" }), ["status"]);
  assert.deepEqual(codes({ kind: "protein" }), ["status"]);
  assert.deepEqual(codes({ part: "prescribed_peptides" }), ["status"]);
  assert.deepEqual(codes({ part: "prescribed_peptides", market: "discontinued" }), []);
  assert.ok(codes({ part: "prescribed_peptides", market: "approved" }, "warning").includes("status-source"));
  assert.ok(claimCodes({ url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3a97c40f-0c83-42d7-a8ee-484b208db4e3" }, "warning").includes("ruo-label"));
});

test("dates are real ISO dates in a possible order", () => {
  for (const value of ["2024", "2024-02", "2024-02-29"]) assert.ok(isIsoDate(value), value);
  for (const value of ["", "2023-02-29", "2024-13", "2024-2-1", "05/01/2024", "2024-05-01T00:00:00Z"]) assert.ok(!isIsoDate(value), value);
  assert.ok(!isIsoDate("2024-02", "day"));
  assert.deepEqual(claimCodes({ date: "" }), ["date"]);
  assert.deepEqual(claimCodes({ date: "2023-02-30" }), ["date"]);
  assert.ok(claimCodes({ date: "2027-01-01" }).includes("date"));
  // A lookup happens on one day, so a month is too vague.
  assert.deepEqual(claimCodes({ source: "PubChem CID 5. Registry lookup.", date: "2026-11" }), ["date"]);
  assert.deepEqual(claimCodes({ checkedOn: "2026-12" }), ["checked-on"]);
  assert.deepEqual(claimCodes({ checkedOn: "2020-01-01" }), ["checked-on"]);
  assert.deepEqual(claimCodes({ checkedOn: "2026-12-11" }), ["checked-on"]);
  assert.deepEqual(codes({ lastReviewed: "2027-01-01" }), ["last-reviewed"]);
  assert.throws(() => auditRecords([], "2026-02-30"));
});

test("registry lookups turn stale at the shared reminder threshold", () => {
  const lookup = { ...claim, source: "PubChem CID 5. Registry lookup.", date: "2026-06-01" };
  const stale = (date: string) => auditRecords([{ ...record, claims: [lookup] }], date).some(i => i.code === "stale-lookup");
  assert.equal(stale("2026-11-27"), false);
  assert.equal(stale("2026-11-28"), true);
});

test("low-trust claims beside study evidence need a caveat", () => {
  for (const tier of ["vendor_reported", "community"] as const) {
    const report = { ...claim, id: "report", tier };
    for (const study of ["clinical", "preclinical"] as const) {
      const mixed = (limitation?: string) => codes({ claims: [{ ...claim, tier: study }, { ...report, limitation }] });
      assert.deepEqual(mixed(undefined), ["caveat"], `${tier} beside ${study}`);
      assert.deepEqual(mixed("  "), ["caveat"]);
      assert.deepEqual(mixed("The seller supplied this figure."), []);
    }
    // The rule concerns mixed records only.
    assert.deepEqual(codes({ claims: [{ ...report, limitation: undefined }] }), []);
  }
  assert.deepEqual(codes({ claims: [claim, { ...claim, id: "assay", tier: "third_party", limitation: undefined }] }), []);
});

test("duplicate identifiers and placeholders are reported", () => {
  assert.deepEqual(codes({ claims: [claim, claim] }), ["claim-id"]);
  assert.ok(auditRecords([record, record], asOf).some(i => i.code === "slug"));
  assert.deepEqual(claimCodes({ placeholder: true, url: undefined }), []);
  assert.deepEqual(claimCodes({ placeholder: true, url: undefined }, "warning"), ["placeholder"]);
});

test("the inventory accounts for every record, claim and tier", () => {
  const report = inventory(compounds);
  assert.equal(Object.values(report.parts).reduce((sum, part) => sum + part.records, 0), compounds.length);
  assert.equal(Object.values(report.parts).reduce((sum, part) => sum + part.claims, 0), report.claims);
  assert.deepEqual(Object.keys(report.tiers), ["REF", "CLIN", "PRE", "3P", "VEN", "COMM"]);
  assert.equal(Object.values(report.tiers).reduce((sum, tier) => sum + tier.claims, 0), report.claims);
  assert.equal(report.dates.registryLookups.claims + report.dates.sourceDates.claims, report.claims);
});

test("mass basis separates plain chains from modified compounds", () => {
  const basis = (slug: string) => massBasis(molecularData(getCompound(slug)!));
  for (const slug of ["bpc-157", "ll-37", "epitalon"]) assert.equal(basis(slug), "chain", slug);
  // Amide caps shift the mass by one unit and a disulfide bond by two.
  for (const slug of ["sermorelin", "kisspeptin-10", "aod-9604", "hgh-fragment-176-191"]) assert.equal(basis(slug), "modified", slug);
  for (const slug of ["tb-500", "melanotan-ii", "setmelanotide"]) assert.equal(basis(slug), "modified", slug);
  assert.equal(basis("insulin-detemir"), "modified");
  for (const slug of ["semaglutide", "tirzepatide", "insulin", "oxytocin"])
    assert.equal(basis(slug), "modified", slug);
  assert.equal(basis("ghk-cu"), "none");
  assert.equal(chainMass([]), undefined);
  assert.equal(chainMass([{ sequence: "GX" }]), undefined);
  assert.ok(Math.abs(chainMass([{ sequence: "G" }])! - 75.07) < 0.01);
});

test("mass filters combine and disclose records a range leaves out", async () => {
  const entries: SearchEntry[] = await catalogSearch().json();
  const filters = readFilters(new URLSearchParams("massBasis=chain&maxWeight=1000"));
  const rows = searchCatalog(entries, filters);
  assert.ok(rows.length);
  assert.ok(rows.every(row => row.massBasis === "chain" && row.weight! <= 1000));
  assert.deepEqual(hiddenByRange(entries, emptyFilters), { mass: 0, count: 0 });
  const range = { ...emptyFilters, category: "metabolic", minWeight: "1" };
  const metabolic = entries.filter(entry => entry.category === "metabolic");
  assert.equal(searchCatalog(entries, range).length + hiddenByRange(entries, range).mass, metabolic.length);
});

test("comparison rows mark differences and keep the first record as baseline", () => {
  const profiles = ["insulin", "insulin-glargine"].map(slug => comparisonProfile(getCompound(slug)!));
  const rows = new Map(comparisonRows(profiles).map(row => [row.id, row]));
  for (const id of ["class", "status", "highest-tier", "residues", "sequence", "endpoints", "caveats"]) assert.ok(rows.has(id), id);
  assert.equal(rows.get("class")!.differs, false);
  assert.equal(rows.get("residues")!.differs, true);
  assert.equal(rows.get("residue-delta")!.differs, null);
  assert.equal(rows.get("residue-delta")!.cells[1][0].text, "+2 residues vs Insulin");
  assert.equal(rows.get("sequence")!.cells[0][0].text, "2 chains of 21 and 30 residues");
  const three = comparisonRows([...profiles, comparisonProfile(getCompound("tb-500")!)]);
  assert.ok(!three.some(row => row.id === "residue-delta"));
  assert.ok(three.every(row => row.cells.length === 3));
});

test("comparison endpoints and caveats link to claims on the same record", () => {
  for (const compound of compounds) {
    const profile = comparisonProfile(compound);
    const ids = new Set(citedClaims(compound).map(item => item.id));
    assert.ok(profile.endpoints.length && profile.caveats.length, compound.slug);
    for (const { href, text } of [...profile.endpoints, ...profile.caveats]) {
      assert.ok(text.trim(), compound.slug);
      if (!href) continue;
      const [path, fragment] = href.split("#");
      assert.equal(path, `/compounds/${compound.slug}`);
      if (fragment) assert.ok(ids.has(fragment.replace(/^claim-/, "")), href);
    }
  }
  assert.ok(comparisonProfile(getCompound("tb-500")!).caveats.some(({ text }) => text === "No clinical evidence is cited."));
});

test("evidence exports carry every cited claim and its fragment", async () => {
  const context = (slug: string) => ({ params: Promise.resolve({ slug }) });
  const request = new Request("https://proteinpeptide.com/");
  const insulin = getCompound("insulin")!;
  const json = await (await evidenceJsonRoute(request, context("insulin"))).json();
  assert.deepEqual(json, evidenceExport(insulin));
  assert.deepEqual(json.claims.map((row: { claimId: string }) => row.claimId), citedClaims(insulin).map(item => item.id));
  assert.ok(json.claims.every((row: { claimUrl: string; claimId: string }) => row.claimUrl.endsWith("#claim-" + row.claimId)));
  const response = await evidenceCsvRoute(request, context("insulin"));
  assert.equal(response.headers.get("X-Robots-Tag"), "noindex");
  assert.equal((await response.text()).split("\r\n").length, citedClaims(insulin).length + 1);
  assert.equal((await evidenceCsvRoute(request, context("missing"))).status, 404);
  assert.equal(toCsv([['a "b", c', null]]), '"a ""b"", c",""');
  assert.match(claimCitation(insulin, insulin.claims[0]), /Evidence tier: Reference\n/);
  assert.equal(clinicalCsv(clinicalClaims([insulin])).split("\r\n").length, clinicalClaims([insulin]).length + 1);
});

test("changelogs only repeat dates already in the catalog", () => {
  for (const compound of compounds) {
    const entries = recordChangelog(compound);
    assert.ok(entries.some(entry => entry.date === compound.lastReviewed && entry.text === "Record reviewed"));
    assert.deepEqual(entries, entries.toSorted((a, b) => b.date.localeCompare(a.date)));
    const checked = entries.reduce((sum, { text }) => sum + Number(text.match(/^(\d+) source/)?.[1] ?? 0), 0);
    assert.equal(checked, citedClaims(compound).filter(item => item.checkedOn).length);
  }
  for (const guide of guides) assert.ok(guideChangelog(guide).every(({ date }) => isIsoDate(date, "day")), guide.slug);
});

test("every catalog filter gets a noindex rule on both filter pages", () => {
  for (const path of ["/", "/explore"]) for (const key of filterKeys) assert.ok(facetParams[path].includes(key), path + key);
  const rules = facetHeaders();
  assert.equal(new Set(rules.map(rule => rule.source + rule.has[0].key)).size, rules.length);
  assert.ok(rules.every(rule => rule.has.length === 1 && rule.headers[0].value === "noindex, follow"));
});
