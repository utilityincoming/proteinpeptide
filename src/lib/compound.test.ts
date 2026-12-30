import { molecularIdentityReport } from "./molecular-identity-report";
import { backboneLayout } from "./backbone-layout";
import { readFileSync as readArchitectureReview } from "node:fs";
import { structuralProvenanceReport } from "./structural-provenance-report";
import { structuralCoverageReport, structuralCoverageRow } from "./structural-coverage";
import { backboneReviews } from "./backbone-reviews";
import { applyInsulinDelta, structuralEvidence, structuralEvidenceFor, structuralReviewQueue } from "./structural-provenance";
import { comparativeArchitecture, atlasComparisonPairs, atlasRelatedComparisons } from "./comparison-architecture";
import { alignTokenPair } from "./sequence-alignment";
import { molecularAtlas } from "./molecular-atlas";
import { emptyAtlasFilters, filterAtlas, motifMatches } from "./atlas-filter";
import { recordDiscovery, trialDiscovery, studiesForGuide, studiesForPair } from "./research-discovery";
import { regulatoryClaims } from "./regulatory-claims";
import { humanStudies } from "./human-studies";
import { clinicalReviews } from "./clinical-review";
import { trials as trialIndex } from "./trial-charts";
import sitemap from "../app/sitemap";
import { hubs } from "./class-hubs";
import { profileLayout } from "./profile-layout";
import { correctionNotice } from "./correction-notices";
import { GET as quickJump, type JumpEntry } from "../app/quick-jump/route";
import { jumpResults, paletteResults } from "./quick-jump";
import { guides } from "./guides";
import { guideCharts } from "./guide-charts";
import { passageReport } from "./passage-review";
import { GET as comparisonData } from "../app/comparison-data/[slug]/route";
import { chartEndpoints, clinicalClaims, findClinical } from "./clinical-research";
import { filterRegulatory, regulatoryRecord } from "./regulatory";
import { molecularRecord, molarMass } from "./molecular-reference";
import { explore, explorerCsv } from "./explorer";
import { GET as exportCatalog } from "../app/catalog.json/route";
import { comparisonDescription, comparisonFinding } from "./comparison-evidence";
import { featuredPairs } from "./featured-pairs";
import { compoundJsonLd } from "./structured-data";
import { compoundOpening } from "./compound-opening";
import { checkSummary, compoundSummary, noHumanStudy, summarySentences, summarySlugs } from "./compound-summaries";
import { allowedPairs, comparisonSubgroups, excludedPairs, sharedSubgroup } from "./comparison-index";
import { comparisonPair, indexableComparisonPairs, indexingRule, isIndexablePair, isReviewedPair, qualifyingRule, reviewedComparisonPairs, siblingPairs } from "./compare-pairs";
import { EVIDENCE_TIERS, TIER_META } from "./compound";
import assert from "node:assert/strict";
import test from "node:test";
import { catalogByPart, compounds, getCompound } from "./catalog";
import { GET as catalogSearch } from "../app/catalog-search/route";
import { emptyFilters, readFilters, searchCatalog, type SearchEntry } from "./catalog-search";
import { alignChains, alignSequences, alignTracks, classifyPair, summarizeAlignment, summarizeTracks } from "./sequence-alignment";
import { compoundDescription, compoundTitle } from "./compound-description";
import { identitySources, INSULIN_CHAINS, LISPRO_CHAINS, molecularData } from "./molecular-data";
import { architectureFor, architecturePilot, architectureExpansion, architectureCoverage, architectureProvenance, architectureChemistry, architectureNamed, architectureTherapeutic, architectureMature, architectureNeurotrophic, architectureFgf, architectureIgfbp, architectureGlobin, architectureRedox, architectureCarrier, architectureHematopoietic, architectureCardiac, architectureRegulatory, architectureIdentity, architectureEdited } from "./molecular-architecture";
import { profileModified } from "./profile-lessons";
import { recordChangelog } from "./methodology";
import { citedClaims, dateStatus, groupClaimsByTier, hasVerifiedClaims, isStub, tiersPresent } from "./compound";

test("a compound with no sourced claims is a stub", () => {
  const empty = {
    slug: "empty",
    lastReviewed: "2026-12-12",
    name: "Empty",
    aliases: [],
    kind: "protein" as const,
    molecularClass: "metabolic" as const,
    part: "proteins" as const,
    market: "reference" as const,
    overview: "No claims.",
    claims: [],
  };
  assert.equal(isStub(empty), true);
  assert.deepEqual(tiersPresent(empty), []);
});

test("insulin balances a registry identity with the Humulin R indication", () => {
  const insulin = getCompound("insulin");
  assert.ok(insulin);
  assert.equal(isStub(insulin), false);
  assert.deepEqual(tiersPresent(insulin), ["reference", "clinical"]);
  const registry = insulin.claims.find((claim) => claim.id === "insulin-uniprot");
  assert.ok(registry);
  assert.equal(registry.placeholder, undefined);
  assert.equal(registry.url, "https://www.uniprot.org/uniprotkb/P01308/entry");
  const humulin = insulin.claims.find((claim) => claim.id === "insulin-humulin");
  assert.ok(humulin);
  assert.equal(humulin.placeholder, undefined);
  assert.equal(humulin.date, "2026-06-16");
  assert.match(humulin.text, /glycemic control/);
});

test("growth factor and interferon records link clinical findings to named sources", () => {
  for (const slug of ["egf", "follistatin", "interferon-alfa", "interferon-beta", "palifermin", "becaplermin", "cetrorelix", "ganirelix"]) {
    const compound = getCompound(slug);
    assert.ok(compound);
    assert.equal(isStub(compound), false);
    assert.deepEqual(tiersPresent(compound), ["reference", "clinical"]);
    assert.ok(compound.claims.some(c => c.tier === "clinical" && c.limitation && c.checkedOn));
    assert.doesNotMatch(compoundDescription(compound), /undefined|preclinical studies|not yet entered/);
  }
});

test("checked clinical lines keep the population and the document", () => {
  const semaglutide = getCompound("semaglutide");
  const step = semaglutide?.claims.find((claim) => claim.id === "semaglutide-step1");
  assert.ok(step);
  assert.equal(step.placeholder, undefined);
  assert.equal(step.date, "2021-02-10");
  assert.match(step.text, /without diabetes/);
  assert.doesNotMatch(step.text, /\d mg/);
  assert.equal(step.url, "https://pubmed.ncbi.nlm.nih.gov/33567185/");

  const octreotide = getCompound("octreotide");
  const acromegaly = octreotide?.claims.find((claim) => claim.id === "octreotide-acromegaly");
  assert.ok(acromegaly);
  assert.equal(acromegaly.placeholder, undefined);
  assert.match(acromegaly.text, /bromocriptine/);
  assert.equal(acromegaly.date, "2024-07-01");

  const filgrastim = getCompound("filgrastim");
  const neutropenia = filgrastim?.claims.find(
    (claim) => claim.id === "filgrastim-neutropenia",
  );
  assert.ok(neutropenia);
  assert.equal(neutropenia.placeholder, undefined);
  assert.match(neutropenia.text, /nonmyeloid malignancies/);

  const igf = getCompound("igf-1");
  const mecasermin = igf?.claims.find((claim) => claim.id === "igf1-mecasermin");
  assert.ok(mecasermin);
  assert.equal(mecasermin.placeholder, undefined);
  assert.match(mecasermin.text, /neutralizing antibodies/);
  assert.match(mecasermin.text, /2 years of age and older/);

  const tesamorelin = getCompound("tesamorelin");
  const egrifta = tesamorelin?.claims.find((claim) => claim.id === "tesamorelin-indication");
  assert.ok(egrifta);
  assert.equal(egrifta.placeholder, undefined);
  assert.match(egrifta.text, /not indicated for weight-loss management/);

  const epo = getCompound("epo");
  const epogen = epo?.claims.find((claim) => claim.id === "epo-epoetin");
  assert.ok(epogen);
  assert.equal(epogen.placeholder, undefined);
  assert.match(epogen.text, /on dialysis and not on dialysis/);
});

test("filgrastim is a protein monograph with a UniProt identity line", () => {
  const filgrastim = getCompound("filgrastim");
  assert.ok(filgrastim);
  assert.equal(filgrastim.kind, "protein");
  assert.equal(filgrastim.molecularClass, "hematopoietic");
  const identity = filgrastim.claims.find((claim) => claim.id === "gcsf-uniprot");
  assert.ok(identity);
  assert.equal(identity.url, "https://www.uniprot.org/uniprotkb/P09919/entry");
});

test("octreotide is a peptide in the growth hormone family", () => {
  const octreotide = getCompound("octreotide");
  assert.ok(octreotide);
  assert.equal(octreotide.kind, "peptide");
  assert.equal(octreotide.molecularClass, "growth_hormone_family");
  assert.equal(isStub(octreotide), false);
});

test("HGH and Long R3 counts resolve to the verified structural references", () => {
  for (const [slug, count] of [["hgh", 191], ["igf-1-lr3", 83]] as const) {
    const record = getCompound(slug)!;
    assert.deepEqual(tiersPresent(record), slug === "hgh" ? ["reference", "clinical"] : ["reference", "preclinical"]);
    assert.equal(record.claims[0].placeholder, undefined);
    assert.equal(molecularData(record).count, count);
    const sequence = record.claims.find(c => c.sequence);
    assert.equal(molecularData(record).countSource?.url, sequence?.locator?.url ?? sequence?.url ?? record.claims[0].locator?.url);
  }
});

test("page summaries cite filed claims and stay between 80 and 130 words", () => {
  assert.equal(summarySlugs.length, 20);
  for (const slug of summarySlugs) {
    const record = getCompound(slug)!;
    const sentences = summarySentences(compoundSummary(record)!);
    const words = sentences.flatMap(sentence => sentence.text.split(/\s+/)).length;
    assert.ok(words >= 80 && words <= 130, `${slug} has ${words} words`);
    // Each cited sentence carries its own link.
    for (const sentence of sentences) if ("cites" in sentence) assert.doesNotMatch(sentence.text, /\. [A-Z]/, slug);
    assert.ok(compoundTitle(slug)!.length <= 60, slug);
    assert.ok(compoundDescription(record).length <= 160, slug);
  }
});

test("a summary fails when its claims are missing or contradict the record", () => {
  const record = getCompound("semaglutide")!;
  const summary = compoundSummary(record)!;
  const about = (text: string) => [{ text, aboutRecord: true as const }];
  assert.throws(() => checkSummary({ ...record, claims: record.claims.filter(c => c.id !== "semaglutide-wegovy") }, summary), /missing claim semaglutide-wegovy/);
  assert.throws(() => checkSummary(record, { ...summary, status: about("No label is cited.") }), /regulatory documents/);
  assert.throws(() => checkSummary(record, { ...summary, humanEvidence: about(noHumanStudy) }), /a human study is on file/);
  assert.throws(() => checkSummary(record, { ...summary, unknown: [] }), /unknown is empty/);
});

test("each weight product cites its own label beside the diabetes label", () => {
  for (const [slug, first, second, product, setid, version, date] of [
    ["semaglutide", "semaglutide-label", "semaglutide-wegovy", "Wegovy", "ee06186f-2aa3-4990-a760-757579d8f77b", 19, "2026-06-18"],
    ["tirzepatide", "tirzepatide-mounjaro", "tirzepatide-zepbound", "Zepbound", "487cd7e7-434c-4925-99fa-aa80b1cc776b", 44, "2026-12-17"],
    ["liraglutide", "liraglutide-victoza", "liraglutide-saxenda", "Saxenda", "3946d389-0926-4f77-a708-0acb8153b143", 23, "2026-12-23"],
  ] as const) {
    const { claims } = getCompound(slug)!;
    assert.ok(claims.some(claim => claim.id === first), first);
    const claim = claims.find(claim => claim.id === second)!;
    assert.equal(claim.url, `https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=${setid}&version=${version}`);
    assert.equal(claim.date, date);
    assert.match(claim.source, new RegExp(`${product}.*SPL version ${version}\\.`));
    assert.match(claim.text, /“to reduce excess body weight and maintain weight reduction long term/);
  }
});

test("checked product labels stay on the product they quote", () => {
  const glargine = getCompound("insulin-glargine");
  const lantus = glargine?.claims.find((claim) => claim.id === "glargine-lantus-indication");
  assert.ok(lantus);
  assert.equal(lantus.placeholder, undefined);
  assert.equal(lantus.date, "2023-07-22");
  assert.match(lantus.text, /diabetic ketoacidosis/);
  assert.equal(isStub(glargine!), false);

  const tirzepatide = getCompound("tirzepatide");
  const mounjaro = tirzepatide?.claims.find((claim) => claim.id === "tirzepatide-mounjaro");
  assert.ok(mounjaro);
  assert.equal(mounjaro.date, "2026-07-29");
  assert.match(tirzepatide?.overview ?? "", /Zepbound/);
  assert.doesNotMatch(mounjaro.text, /Zepbound/);

  const liraglutide = getCompound("liraglutide");
  const victoza = liraglutide?.claims.find((claim) => claim.id === "liraglutide-victoza");
  assert.ok(victoza);
  assert.match(victoza.text, /other liraglutide-containing products is not recommended/);
  assert.doesNotMatch(victoza.text, /type 1 diabetes/);
  assert.doesNotMatch(victoza.text, /Saxenda/);

  const leuprolide = getCompound("leuprolide");
  const lupron = leuprolide?.claims.find((claim) => claim.id === "leuprolide-lupron-375");
  assert.ok(lupron);
  assert.match(lupron.text, /3\.75 mg/);
  assert.match(lupron.text, /endometriosis/);
  assert.doesNotMatch(lupron.text, /prostate/);
});

test("the catalog lists proteins, then prescribed peptides, then research-use-only names", () => {
  const parts = catalogByPart().map((part) => part.meta.id);
  assert.deepEqual(parts, ["proteins", "prescribed_peptides", "research_peptides"]);

  const slugs = compounds.map((compound) => compound.slug);
  assert.equal(new Set(slugs).size, slugs.length);

  const bpc = getCompound("bpc-157");
  assert.ok(bpc);
  assert.equal(bpc.part, "research_peptides");
  assert.equal(bpc.market, "research_use_only");
  assert.equal(isStub(bpc), false);
  assert.deepEqual(tiersPresent(bpc), ["reference", "clinical", "preclinical"]);

  const sermorelin = getCompound("sermorelin");
  assert.ok(sermorelin);
  assert.equal(sermorelin.part, "prescribed_peptides");
  assert.equal(sermorelin.market, "discontinued");

  const lispro = getCompound("insulin-lispro");
  assert.ok(lispro);
  assert.equal(lispro.kind, "protein");
  assert.equal(lispro.part, "proteins");

  const egf = getCompound("egf");
  assert.equal(egf?.market, "reference");
});

test("research-use-only peptides are reference monographs with a registry identity", () => {
  const mots = getCompound("mots-c");
  assert.ok(mots);
  assert.equal(isStub(mots), false);
  assert.deepEqual(tiersPresent(mots), ["reference", "clinical", "preclinical"]);
  const identity = mots.claims.find((claim) => claim.id === "mots-c-pubchem");
  assert.ok(identity);
  assert.equal(identity.placeholder, undefined);
  assert.match(identity.source, /PubChem CID/);
  assert.ok(identity.url?.startsWith("https://pubchem.ncbi.nlm.nih.gov/compound/"));
  // Where PubChem lists a residue sequence, it is carried on the identity line.
  assert.match(identity.text, /Met-Arg-Trp-Gln-Glu-Met-Gly-Tyr-Ile-Phe-Tyr-Pro-Arg-Lys-Leu-Arg/);
  const bpc = getCompound("bpc-157");
  assert.match(bpc?.claims[0].text ?? "", /sequence recorded there is Gly-Glu-Pro/);

  const des = getCompound("igf-1-des")!;
  assert.deepEqual(tiersPresent(des), ["reference", "preclinical"]);
  assert.equal(des.claims[0].placeholder, undefined);
  assert.match(des.claims[0].text, /bovine colostrum/);
  assert.equal(des.claims[0].url, "https://pubmed.ncbi.nlm.nih.gov/3390164/");
});

test("claims group by tier and sort by source date inside the tier", () => {
  const groups = groupClaimsByTier([
    {
      id: "new-community",
      text: "A 2024 anecdote.",
      tier: "community",
      source: "Forum compilation",
      date: "2024-11-01",
    },
    {
      id: "old-clinical",
      text: "A 2019 trial.",
      tier: "clinical",
      source: "Trial report",
      date: "2019-04-02",
    },
    {
      id: "later-clinical",
      text: "A later trial.",
      tier: "clinical",
      source: "Follow-up report",
      date: "2021-01-15",
    },
    {
      id: "unsourced",
      text: "Dropped.",
      tier: "reference",
      source: "   ",
      date: "2020-01-01",
    },
  ]);

  assert.deepEqual(
    groups.map((group) => group.tier),
    ["clinical", "community"],
  );
  assert.deepEqual(
    groups[0].claims.map((claim) => claim.id),
    ["old-clinical", "later-clinical"],
  );
});

test("sequence comparison preserves residues and aligns insertions to the same columns", () => {
  const sequences = ["ACDE", "ACGDE", "ADE"];
  const aligned = alignSequences(sequences);
  assert.deepEqual(aligned, ["AC-DE", "ACGDE", "A--DE"]);
  assert.deepEqual(aligned.map((row) => row.replaceAll("-", "")), sequences);
});

test("catalog search can restore every homepage row in filing order", async () => {
  const entries: SearchEntry[] = await catalogSearch().json();
  for (const part of catalogByPart()) {
    for (const section of part.classes) {
      const rows = entries.filter(e => e.part === part.meta.id && e.category === section.meta.id);
      assert.deepEqual(rows.map(e => [e.slug, e.kind, e.market, e.tiers]),
        section.compounds.map(c => [c.slug, c.kind, c.market, tiersPresent(c)]));
    }
  }
});

test("catalog search combines sequence, claims, and shareable molecular filters", async () => {
  const entries: SearchEntry[] = await catalogSearch().json();
  assert.equal(entries.length, compounds.length);
  const filters = readFilters(new URLSearchParams("q=epppgkp&market=research_use_only&tier=reference&minWeight=1400&maxWeight=1440&residues=15"));
  // Search a continuous stretch in the registry sequence using one-letter notation.
  assert.deepEqual(searchCatalog(entries, filters).map((entry) => entry.slug), ["bpc-157"]);
  assert.ok(searchCatalog(entries, { ...emptyFilters, q: "adults children glycemic" }).some((entry) => entry.slug === "insulin"));
  assert.ok(searchCatalog(entries, { ...emptyFilters, q: "wegovy metabolic" }).some((entry) => entry.slug === "semaglutide"));
  assert.ok(searchCatalog(entries, { ...emptyFilters, market: "discontinued" }).every((entry) => entry.market === "discontinued"));
  assert.ok(searchCatalog(entries, { ...emptyFilters, maxWeight: "500" }).every((entry) => entry.weight !== undefined && entry.weight <= 500));
});

test("display copy keeps registry and placeholder dates distinct", () => {
  const insulin = getCompound("insulin")!;
  const hgh = getCompound("hgh")!;
  const semaglutide = getCompound("semaglutide")!;
  assert.match(compoundDescription(insulin), /Humulin R.*crossover trial/);
  assert.match(compoundDescription(hgh), /serum IGF-I/);
  assert.match(compoundDescription(getCompound("ll-37")!), /HEAL trial/);
  const trial = semaglutide.claims.find(({ id }) => id === "semaglutide-step1")!;
  assert.match(trial.summary ?? "", /STEP 1 reported.*−14.9%/);
  assert.doesNotMatch(trial.summary ?? "", /2\.4 mg/);
  assert.doesNotMatch(trial.text, /\d mg/);
  assert.match(molecularData(insulin).sequenceSource?.source ?? "", /UniProtKB P01308/);
});

test("insulin lesson sources pinpoint mature-chain annotations and the archived label", () => {
  const insulin = getCompound("insulin")!;
  const lispro = getCompound("insulin-lispro")!;
  const humanB = molecularData(insulin).chains[1].sequence;
  const lisproB = molecularData(lispro).chains[1].sequence;
  assert.equal(humanB.length, lisproB.length);
  assert.deepEqual([...humanB].flatMap((residue, i) => residue === lisproB[i] ? [] : [i + 1]), [28, 29]);
  assert.equal(humanB.slice(27, 29), "PK");
  assert.equal(lisproB.slice(27, 29), "KP");
  for (const claim of [...insulin.claims, ...lispro.claims]) {
    assert.ok(claim.locator?.url.startsWith("https://"));
    assert.match(claim.checkedOn ?? "", /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(claim.scope);
  }
});

test("modified residue notation preserves stereochemistry and excludes terminal groups", () => {
  const record = getCompound("ipamorelin")!;
  const data = molecularData(record);
  assert.deepEqual(data.tokens, ["Aib", "H", "D-2-Nal", "D-Phe", "K"]);
  assert.equal(data.count, 5);
  assert.equal(data.countSource?.url, data.sequenceSource?.url);
  assert.deepEqual(data.chains, []);
});

test("pairwise alignment classifies matches, substitutions, insertions and deletions", () => {
  const columns = classifyPair("ACDEF", "AKDGEF");
  assert.deepEqual(columns.map(({ kind }) => kind), ["match", "substitution", "match", "insertion", "match", "match"]);
  assert.equal(columns[3].posA, undefined);
  assert.equal(columns[3].posB, 4);
  assert.deepEqual(classifyPair("ACD", "AD").map(({ kind }) => kind), ["match", "deletion", "match"]);
});

test("chain alignment keeps chains separate and counts lispro's B-chain swap", () => {
  const columns = alignChains(INSULIN_CHAINS, LISPRO_CHAINS);
  assert.equal(columns.filter(({ kind }) => kind === "boundary").length, 1);
  const boundary = columns.findIndex(({ kind }) => kind === "boundary");
  assert.ok(columns.slice(0, boundary).every(({ kind }) => kind === "match"));
  const summary = summarizeAlignment(columns);
  assert.equal(summary.match + summary.substitution + summary.insertion + summary.deletion, 51);
  assert.equal(summary.insertion, summary.deletion);
  assert.ok(summary.identity > 90);
});

test("claim date status separates checked, unchecked, undated and placeholder citations", () => {
  const base = { id: "x", text: "t", tier: "reference" as const, source: "S", date: "2020-01-01" };
  assert.equal(dateStatus({ ...base, checkedOn: "2026-01-01" }), "checked");
  assert.equal(dateStatus(base), "unchecked");
  assert.equal(dateStatus({ ...base, date: "" }), "undated");
  assert.equal(dateStatus({ ...base, placeholder: true, checkedOn: "2026-01-01" }), "placeholder");
});

test("catalog search filters residue ranges and verified-citation records", async () => {
  const entries: SearchEntry[] = await catalogSearch().json();
  assert.equal(readFilters(new URLSearchParams("cited=0")).cited, "");
  assert.equal(readFilters(new URLSearchParams("cited=1")).cited, "1");
  const cited = searchCatalog(entries, { ...emptyFilters, cited: "1" });
  assert.equal(cited.length, compounds.filter(hasVerifiedClaims).length);
  assert.ok(cited.every((entry) => entry.verified));
  const ranged = searchCatalog(entries, { ...emptyFilters, minResidues: "20", maxResidues: "60" });
  assert.ok(ranged.length > 0);
  assert.ok(ranged.every((entry) => entry.count !== undefined && entry.count >= 20 && entry.count <= 60));
});

test("review dates, citations and canonical claim links are complete", () => {
  assert.deepEqual(EVIDENCE_TIERS.map(t => TIER_META[t].short), ["REF", "CLIN", "PRE", "3P", "VEN", "COMM"]);
  for (const c of compounds) {
    assert.match(c.lastReviewed, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(hasVerifiedClaims(c), c.slug);
    assert.equal(new Set(c.claims.map(a => a.id)).size, c.claims.length, c.slug);
    for (const a of c.claims) {
      assert.ok(a.source.trim() && a.text.trim() && !a.placeholder, a.id);
      assert.match(a.url ?? "", /^https:\/\//);
      assert.match(a.date, /^\d{4}(-\d{2}(-\d{2})?)?$/, a.id);
      assert.ok(a.date <= c.lastReviewed, a.id);
      if (a.checkedOn) assert.ok(a.date <= a.checkedOn && a.checkedOn <= c.lastReviewed, c.slug + " " + a.id);
      if (a.sequence) assert.equal(a.tier, "reference");
    }
    const page = compoundJsonLd(c)["@graph"].find(n => n["@type"] === "MedicalWebPage");
    assert.ok(page && "lastReviewed" in page && page.lastReviewed === c.lastReviewed);
  }
});

test("priority sequences and study boundaries survive search and rendering", async () => {
  const expected: Record<string, number> = {
    "bpc-157": 15, "tb-500": 7, "cjc-1295": 30, ipamorelin: 5,
    "ghrp-2": 6, "ghrp-6": 6, "melanotan-ii": 7, "aod-9604": 16,
    "igf-1-lr3": 83, semaglutide: 31, tirzepatide: 39, retatrutide: 39,
    "ghk-cu": 3, tesamorelin: 44, sermorelin: 29,
  };
  const search: SearchEntry[] = await catalogSearch().json();
  for (const [slug, count] of Object.entries(expected)) {
    const record = getCompound(slug)!;
    const data = molecularData(record);
    assert.equal(data.tokens?.length, count, slug);
    assert.ok(data.sequenceSource?.url, slug);
    assert.equal(search.find(s => s.slug === slug)?.count, count);
    assert.ok(record.claims.some(c => c.limitation), slug);
    assert.doesNotMatch(compoundOpening(record), /placeholder|citations are absent|limited to/i);
    assert.deepEqual(tiersPresent(record), ["tb-500", "igf-1-lr3"].includes(slug)
      ? ["reference", "preclinical"] : ["reference", "clinical", "preclinical"]);
  }
  // hGH fragment 176-191 carries a UniProt-derived sequence but no clinical claim.
  const fragment = molecularData(getCompound("hgh-fragment-176-191")!);
  assert.equal(fragment.tokens?.join(""), "FLRIVQCRSVEGSCGF");
  assert.equal(fragment.count, 16);
  assert.match(fragment.sequenceSource?.source ?? "", /UniProtKB P01241/);
  assert.deepEqual(tiersPresent(getCompound("hgh-fragment-176-191")!), ["reference", "preclinical"]);
  assert.deepEqual(molecularData(getCompound("ghrp-2")!).tokens, ["D-Ala", "D-2-Nal", "A", "W", "D-Phe", "K"]);
  assert.equal(molecularData(getCompound("retatrutide")!).tokens?.[12], "αMeLeu");
  assert.equal(molecularData(getCompound("igf-1-lr3")!).tokens?.[51], "C");
  assert.equal(molecularData(getCompound("insulin-aspart")!).chains[1].sequence[27], "D");
  assert.equal(molecularData(getCompound("insulin-glargine")!).count, 53);
});

test("each featured answer cites both canonical records", () => {
  const pairs = new Map(reviewedComparisonPairs().map(p => [p.slugs, p]));
  for (const [key, { citations }] of Object.entries(featuredPairs)) {
    const pair = pairs.get(key);
    assert.ok(pair, key);
    [pair.first, pair.second].forEach((record, i) => {
      assert.ok(record.claims.some(c => c.id === citations[i] && !c.placeholder), key);
    });
  }
});

test("second cluster separates human outcomes from laboratory observations", () => {
  const lengths = {
    "mots-c": 16, "thymosin-alpha-1": 28, "ll-37": 37, epitalon: 4,
    selank: 7, semax: 7, "kisspeptin-10": 10, hexarelin: 6,
    cagrilintide: 37, survodutide: 29, mazdutide: 34,
  };
  for (const [slug, count] of Object.entries(lengths)) {
    const c = getCompound(slug)!;
    assert.deepEqual(tiersPresent(c), ["reference", "clinical", "preclinical"], slug);
    assert.equal(molecularData(c).count, count, slug);
    assert.ok(c.claims.some(a => a.tier === "clinical" && a.limitation), slug);
    assert.doesNotMatch(c.overview + compoundOpening(c), /identity only|absent|no .*study is cited/i);
    for (const claim of c.claims.filter(a => a.tier !== "reference")) {
      assert.ok(claim.checkedOn && claim.url?.startsWith("https://pubmed.ncbi.nlm.nih.gov/"), slug);
    }
  }
  const epitalon = getCompound("epitalon")!;
  assert.equal(epitalon.claims.find(a => a.text.includes("fibroblast"))?.tier, "preclinical");
  assert.match(getCompound("mots-c")!.claims.find(a => a.tier === "clinical")!.text, /naturally produced/);
  assert.equal(molecularData(getCompound("survodutide")!).tokens?.[1], "Ac4c");
  assert.equal(molecularData(getCompound("mazdutide")!).tokens?.[1], "Aib");
  const chain = molecularData(getCompound("cagrilintide")!).tokens!;
  assert.deepEqual([chain[1], chain[6]], ["C", "C"]);
});

test("mitochondrial sequences and clinical comparisons retain their study context", () => {
  for (const [slug, sequence] of [["humanin", "MAPRGFSCLLLLTSEIDLPVKRRA"], ["shlp2", "MGVKFFTLSTRFFPSVQRAVPLWTNS"]]) {
    const record = getCompound(slug)!;
    assert.equal(molecularData(record).tokens?.join(""), sequence);
    assert.ok(record.claims.some(c => c.tier === "preclinical"));
    assert.ok(record.claims.some(c => c.id === "pmid-32271093" && c.tier === "clinical" && c.limitation));
  }
  for (const slug of ["insulin-glargine", "insulin-degludec"]) {
    const study = getCompound(slug)!.claims.find(c => c.id === "pmid-28605603");
    assert.match(study!.limitation!, /noninferiority/);
  }
});

test("every reviewed comparison has a distinct question, answer and search description", () => {
  const questions = new Map<string, string>();
  const answers = new Set<string>();
  const descriptions = new Set<string>();
  for (const { first, second, slugs } of reviewedComparisonPairs()) {
    const pair = featuredPairs[slugs];
    assert.ok(pair?.question.trim() && pair.answer.trim(), slugs);
    assert.ok(comparisonFinding(first) && comparisonFinding(second), slugs);
    const description = comparisonDescription(first, second);
    assert.ok(description.includes(first.name) && description.includes(second.name), slugs);
    assert.ok(description.includes(pair.question), slugs);
    if (description.length > 160) assert.ok(description.endsWith(pair.question), slugs);
    const question = pair.question.trim().toLowerCase().replace(/\s+/g, " ");
    assert.ok(!questions.has(question), `${slugs} repeats the question from ${questions.get(question)}`);
    questions.set(question, slugs);
    assert.ok(!answers.has(pair.answer.trim()), slugs);
    assert.ok(!descriptions.has(description), slugs);
    answers.add(pair.answer.trim());
    descriptions.add(description);
  }
});

test("multi-track alignment shares insertion columns and classifies each track against the reference", () => {
  const tracks = [
    { name: "ref", chains: [{ name: "A", sequence: "ACDE" }] },
    { name: "ins", chains: [{ name: "A", sequence: "ACGDE" }] },
    { name: "del", chains: [{ name: "A", sequence: "ADE" }] },
    { name: "sub", chains: [{ name: "A", sequence: "AKDE" }] },
  ];
  const columns = alignTracks(tracks);
  const rows = tracks.map((_, track) => columns.map((column) => column.kind === "aligned" ? column.residues[track] : "|").join(""));
  assert.deepEqual(rows, ["AC-DE", "ACGDE", "A--DE", "AK-DE"]);
  const [, ins, del, sub] = summarizeTracks(columns, tracks.length);
  assert.equal(ins.insertion, 1);
  assert.equal(del.deletion, 1);
  assert.equal(sub.substitution, 1);
  assert.equal(columns.filter((column) => column.kind === "aligned" && column.conserved).length, 3);
});

test("multi-track alignment keeps chain boundaries and residue positions per chain", () => {
  const insulin = { name: "Insulin", chains: INSULIN_CHAINS };
  const lispro = { name: "Lispro", chains: LISPRO_CHAINS };
  const columns = alignTracks([insulin, lispro, insulin]);
  assert.equal(columns.filter(({ kind }) => kind === "boundary").length, 1);
  const differing = columns.filter((column) => column.kind === "aligned" && !column.conserved);
  assert.deepEqual(differing.map((column) => column.kind === "aligned" && column.positions[1]), [28, 29]);
  const [, lisproSummary, self] = summarizeTracks(columns, 3);
  assert.equal(lisproSummary.substitution, 2);
  assert.equal(self.identity, 100);
});

test("catalog export preserves claim fields, tier order and published sequences", async () => {
  const data = await exportCatalog().json();
  assert.equal(data.schemaVersion, 1);
  assert.deepEqual(data.tiers.map((tier: { id: string }) => tier.id), EVIDENCE_TIERS);
  assert.equal(data.compounds.length, compounds.length);
  for (const [index, record] of compounds.entries()) {
    const row = data.compounds[index];
    assert.equal(row.slug, record.slug);
    assert.equal(row.lastReviewed, record.lastReviewed);
    assert.deepEqual(row.chains, molecularData(record).chains);
    assert.equal(row.notation, molecularData(record).notation);
    assert.equal(row.claims.length, record.claims.length);
    for (const [i, claim] of record.claims.entries()) {
      const { dateLabel, ...fields } = row.claims[i];
      assert.ok(dateLabel);
      assert.deepEqual(fields, JSON.parse(JSON.stringify(claim)));
    }
  }
});

test("identity observations preserve tier and distinguish precursors from record counts", async () => {
  const des = getCompound("igf-1-des")!;
  assert.deepEqual(identitySources(des).map(c => [c.id, c.tier]), [
    ["igf-1-des-identity", "preclinical"], ["igf-1-des-sequence", "reference"],
  ]);
  const data = await exportCatalog().json();
  const row = (slug: string) => data.compounds.find((c: { slug: string }) => c.slug === slug);
  assert.equal(row(des.slug).residueCount, 67);
  assert.deepEqual(row(des.slug).identitySources, ["igf-1-des-identity", "igf-1-des-sequence"]);
  assert.equal(row("darbepoetin").residueCount, 165);
  for (const [slug, count] of Object.entries({ palifermin: 194, becaplermin: 241, "interferon-beta": 187 })) {
    assert.equal(row(slug).precursorCount, count);
    assert.equal(row(slug).residueCount, ({ palifermin: 140, becaplermin: 218, "interferon-beta": 166 } as Record<string, number>)[slug]);
  }
});

test("GSRS identities close the last reference gaps", () => {
  for (const record of compounds) assert.ok(tiersPresent(record).includes("reference"), record.slug);
  const des = molecularData(getCompound("igf-1-des")!);
  // The human chain matches UniProt P05019 positions 52–118.
  assert.equal(des.tokens?.join(""), "TLCGAELVDALQFVCGDRGFYFNKPTGYGSSSRRAPQTGIVDECCFRSCDLRRLEMYCAPLKPAKSA");
  for (const [a, b] of [[3, 45], [15, 58], [44, 49]]) assert.equal(des.tokens![a - 1] + des.tokens![b - 1], "CC");
  const liraglutide = molecularData(getCompound("liraglutide")!);
  assert.equal(liraglutide.count, 31);
  assert.equal(liraglutide.residueLabels?.[19], "Lys");
  const leuprolide = molecularData(getCompound("leuprolide")!);
  assert.equal(leuprolide.formula, "C59H84N16O12");
  assert.equal(leuprolide.weight, 1209.4);
  assert.match(leuprolide.weightSource?.url ?? "", /gsrs\.ncats/);
});

test("each sourced record has a summary and new highlights cite its strongest tier", () => {
  for (const record of compounds) {
    const claims = record.claims.filter(c => !c.placeholder && c.source.trim());
    if (!claims.length) continue;
    const finding = claims.find(c => c.limitation);
    assert.ok(finding, record.slug);
    if (finding.highlight) {
      assert.equal(finding.tier, EVIDENCE_TIERS.find(t => claims.some(c => c.tier === t)), record.slug);
      assert.ok(finding.highlight.endsWith(".") && finding.limitation?.endsWith("."));
    }
  }
});

test("comparison neighbors stay in class and reach every eligible pair", () => {
  const pairs = indexableComparisonPairs();
  const byKey = new Map(pairs.map(pair => [pair.slugs, pair]));
  const incoming = new Set<string>();
  for (const { first, second, slugs } of pairs) {
    const neighbors = siblingPairs(first, second);
    // One neighbor for each compound that appears in another indexable pair.
    const linked = [first, second].filter(record => pairs.some(p => p.slugs !== slugs && [p.first, p.second].includes(record)));
    assert.equal(new Set(neighbors.map(n => n.slugs)).size, linked.length, slugs);
    for (const neighbor of neighbors) {
      assert.notEqual(neighbor.slugs, slugs);
      assert.equal(byKey.get(neighbor.slugs)?.first.molecularClass, first.molecularClass);
      incoming.add(neighbor.slugs);
    }
  }
  for (const { first, second, slugs } of pairs) {
    if (siblingPairs(first, second).length) assert.ok(incoming.has(slugs), slugs);
  }
});

test("each subgroup member belongs to its class and to one subgroup", () => {
  const seen = new Set<string>();
  for (const [category, groups] of Object.entries(comparisonSubgroups)) {
    for (const { id, members } of groups) {
      assert.ok(members.length > 1, id);
      for (const slug of members) {
        assert.equal(getCompound(slug)?.molecularClass, category, slug);
        assert.ok(!seen.has(slug), slug);
        seen.add(slug);
      }
    }
  }
  for (const slug of ["glucagon", "fgf21"]) assert.ok(!seen.has(slug), slug);
  assert.equal(sharedSubgroup("semaglutide", "tirzepatide")?.id, "incretin-amylin");
  assert.equal(sharedSubgroup("insulin", "semaglutide"), undefined);
  assert.equal(sharedSubgroup("glucagon", "fgf21"), undefined);
});

test("a reviewed pair needs a stated reason to be indexed", () => {
  const rule = (a: string, b: string) => indexingRule(getCompound(a)!, getCompound(b)!);
  assert.equal(rule("semaglutide", "tirzepatide"), "subgroup");
  assert.equal(rule("tirzepatide", "semaglutide"), "subgroup");
  assert.equal(rule("catalase", "sod1"), "small class");
  assert.equal(rule("selank", "semax"), "shared study");
  assert.equal(rule("apoa1", "insulin-lispro"), undefined);
  assert.equal(rule("insulin", "oxytocin"), undefined);
  assert.equal(rule("insulin", "insulin"), undefined);
  assert.ok(isReviewedPair(getCompound("apoa1")!, getCompound("insulin-lispro")!));
  for (const [slugs, { reason, evidence }] of Object.entries(allowedPairs)) {
    const [first, second] = slugs.split("-vs-").map(slug => getCompound(slug)!);
    // An entry that another rule already covers is out of date.
    assert.equal(indexingRule(first, second), "allowlist", slugs);
    assert.ok(reason.trim(), slugs);
    [first, second].forEach((record, i) =>
      assert.ok(record.claims.some(claim => claim.id === evidence[i] && !claim.placeholder), slugs));
  }
  const excluded = excludedPairs.flatMap(({ reason, pairs }) => {
    assert.ok(reason.trim());
    return pairs;
  });
  assert.equal(new Set(excluded).size, excluded.length);
  for (const slugs of excluded) {
    const [first, second] = slugs.split("-vs-").map(slug => getCompound(slug)!);
    assert.equal(comparisonPair(first, second).slugs, slugs);
    // An entry that no rule covers is out of date.
    assert.ok(["subgroup", "shared study"].includes(qualifyingRule(first, second)!), slugs);
    assert.equal(indexingRule(first, second), undefined, slugs);
  }
  // A reviewed page outside the index still leads to indexed neighbors only.
  for (const { first, second } of reviewedComparisonPairs()) {
    for (const { slugs } of siblingPairs(first, second)) {
      const [a, b] = slugs.split("-vs-").map(slug => getCompound(slug)!);
      assert.ok(isIndexablePair(a, b), slugs);
    }
  }
});

test("reference proteins distinguish intact chains, fragments and precursors", () => {
  const lengths = {
    adiponectin: 226, leptin: 146, "kit-ligand": 248, thrombopoietin: 332,
    bdnf: 119, ngf: 120, prolactin: 199, "relaxin-1": 54,
    "igfbp-1": 234, "igfbp-3": 264, fgf1: 140, fgf2: 146, fgf21: 181,
    resistin: 90, amh: 109, shbg: 373, angiotensinogen: 452, renin: 340,
    apoa1: 243, apoe: 299, tbg: 395, transthyretin: 127, "gm-csf": 127,
    "il-3": 133, "nt-3": 119, "nt-4": 130, plgf: 203, "vegf-b": 186,
    lactoferrin: 691, transferrin: 679, albumin: 585, "vitamin-d-binding-protein": 458,
    myoglobin: 153, neuroglobin: 151, catalase: 526, sod1: 153,
    "cardiac-troponin-i": 209, "cardiac-troponin-t": 297,
    "ferritin-heavy": 183, "ferritin-light": 174, "mitochondrial-ferritin": 193,
    "hemoglobin-alpha": 141, "hemoglobin-beta": 146, sod2: 198, sod3: 222,
    fgf23: 227, "parathyroid-hormone": 84,
  };
  for (const [slug, length] of Object.entries(lengths)) {
    const record = getCompound(slug)!;
    assert.equal(record.market, "reference");
    assert.equal(new Set(record.aliases).size, record.aliases.length);
    assert.deepEqual(tiersPresent(record), ["reference", "clinical", "preclinical"], slug);
    const data = molecularData(record);
    assert.equal(data.count, length, slug);
    if (length && slug !== "relaxin-1") {
      const span = record.claims[0].text.match(/positions (\d+)–(\d+)(?: of the human precursor)?, a span of/)!;
      assert.equal(Number(span[2]) - Number(span[1]) + 1, length);
      assert.equal(data.countBasis, (Object.hasOwn(architectureMature, slug) || Object.hasOwn(architectureNeurotrophic, slug) || Object.hasOwn(architectureFgf, slug) || Object.hasOwn(architectureIgfbp, slug) || Object.hasOwn(architectureGlobin, slug) || Object.hasOwn(architectureRedox, slug) || Object.hasOwn(architectureCarrier, slug) || Object.hasOwn(architectureHematopoietic, slug) || Object.hasOwn(architectureCardiac, slug) || Object.hasOwn(architectureRegulatory, slug) || Object.hasOwn(architectureIdentity, slug)) ? "Counted from sequence" : "Calculated from chain positions");
    }
  }
  assert.equal(molecularData(getCompound("fgf23")!).precursorCount, 251);
});

test("explorer intersects cited tiers and supports an explicit union", async () => {
  const entries: SearchEntry[] = await catalogSearch().json();
  const query = "tier=clinical&tier=preclinical&kind=peptide";
  for (const mode of ["all", "any"]) {
    const { rows } = explore(entries, new URLSearchParams(query + "&match=" + mode));
    const expected = entries.filter(e => e.kind === "peptide" && (mode === "all"
      ? e.tiers.includes("clinical") && e.tiers.includes("preclinical")
      : e.tiers.includes("clinical") || e.tiers.includes("preclinical")));
    assert.ok(expected.length);
    assert.deepEqual(new Set(rows), new Set(expected));
  }
});

test("explorer sorts unknowns last and exports only filtered records", async () => {
  const entries: SearchEntry[] = await catalogSearch().json();
  const run = (q: string) => explore(entries, new URLSearchParams(q));
  for (const q of ["minWeight=30&maxWeight=10", "minResidues=1.2", "maxWeight=-1"]) {
    assert.ok(run(q).issue);
    assert.equal(run(q).rows.length, 0);
  }
  for (const sort of ["mass", "mass-desc"]) {
    const { rows } = run("sort=" + sort);
    assert.ok(rows[0].weight);
    assert.equal(rows.at(-1)?.weight, undefined);
  }
  const { rows } = run("category=ferritins&minResidues=174&maxResidues=174");
  assert.deepEqual(rows.map(r => r.slug), ["ferritin-light"]);
  assert.equal(explorerCsv(rows).split("\r\n").length, 2);
  assert.match(explorerCsv(rows), /compounds\/ferritin-light/);
  assert.ok(run("sequence=1").rows.every(r => r.sequences.length));
});

test("molecular reference retains cited counts, chain boundaries and modifications", () => {
  const entry = (slug: string) => molecularRecord(getCompound(slug)!);
  assert.deepEqual(entry("insulin").strands.map(s => s.residues.length), [21, 30]);
  assert.equal(entry("ghrp-2").strands[0].residues[1], "D-2-Nal");
  assert.equal(entry("igf-1-des").count, 67);
  assert.equal(entry("insulin").weight, 5808);
  assert.equal(molarMass(1419.5, true), "1.4195 kg/mol");
  assert.equal(molarMass(1419.5, false), "1,419.5 g/mol");
  for (const record of compounds.map(molecularRecord)) {
    if (record.weight != null) assert.ok(record.weightSource?.url, record.slug);
    if (record.strands.length) {
      assert.ok(record.sequenceSource?.url, record.slug);
      assert.equal(record.strands.flatMap(s => s.residues).length, record.count, record.slug);
    }
  }
});

test("regulatory filters distinguish catalog labels from linked documents", () => {
  const rows = compounds.map(regulatoryRecord);
  assert.ok(filterRegulatory(rows, " SEMAGLUTIDE ", "approved", "DailyMed").length);
  assert.ok(filterRegulatory(rows, " LEPTIN ", "reference", "none").length);
  // A reader can check every filed U.S. status against a linked document.
  for (const market of ["approved", "discontinued"]) assert.deepEqual(filterRegulatory(rows, "", market, "none"), []);
  assert.deepEqual(filterRegulatory(rows, "sermorelin", "discontinued", "FDA").map(r => r.slug), ["sermorelin"]);
  assert.deepEqual(filterRegulatory(rows, "103132", "approved", "FDA").map(r => r.slug), ["interferon-alfa"]);
  assert.equal(filterRegulatory(rows, "103132", "", "DailyMed").length, 0);
  assert.deepEqual(filterRegulatory(rows, "021839", "approved", "DailyMed").map(r => r.slug), ["igf-1"]);
  assert.ok(filterRegulatory(rows, "tesamorelin", "", "DailyMed").length);
  for (const record of compounds) {
    const row = regulatoryRecord(record);
    assert.equal(row.market, record.market);
    for (const doc of row.documents) {
      const claim = record.claims.find(c => c.id === doc.id)!;
      assert.ok(!claim.placeholder && doc.date);
      assert.equal(doc.url, claim.locator?.url ?? claim.url);
    }
    assert.deepEqual(regulatoryRecord({
      ...record, claims: record.claims.map(c => ({ ...c, placeholder: true })),
    }).documents, []);
  }
});

test("clinical directory keeps claims distinct for shared publications", () => {
  const rows = clinicalClaims(compounds);
  const filters = { q: "34170647", compound: "", year: "2021", source: "PubMed" };
  const shared = findClinical(rows, filters);
  assert.deepEqual(shared.map(r => r.slug), ["semaglutide", "tirzepatide"]);
  assert.equal(new Set(shared.map(r => r.key)).size, 1);
  assert.equal(findClinical(rows, { ...filters, compound: "tirzepatide" }).length, 1);
  assert.equal(findClinical(rows, { ...filters, source: "FDA" }).length, 0);
  assert.equal(findClinical(rows, { ...filters, year: "2020" }).length, 0);
  assert.equal(findClinical(rows, { ...filters, q: " WILDING  33567185 " }).length, 1);
});

test("clinical directory preserves cited wording and excludes placeholders and other tiers", () => {
  for (const record of compounds) {
    const expected = record.claims.filter(c => c.tier === "clinical" && c.source.trim() && !c.placeholder);
    const rows = clinicalClaims([record]);
    assert.equal(rows.length, expected.length);
    for (const row of rows) {
      const claim = expected.find(c => c.id === row.id)!;
      assert.equal(row.text, claim.summary ?? claim.text);
      assert.equal(row.href, claim.locator?.url ?? claim.url);
    }
    assert.deepEqual(clinicalClaims([{ ...record, claims: expected.map(c => ({ ...c, placeholder: true })) }]), []);
  }
});

test("comparison data serves one matching public record per slug", async () => {
  const load = (slug: string) => comparisonData(new Request("https://proteinpeptide.com/comparison-data/" + slug),
    { params: Promise.resolve({ slug }) });
  for (const compound of compounds) {
    const response = await load(compound.slug);
    assert.equal(response.headers.get("X-Robots-Tag"), "noindex");
    const row = await response.json();
    assert.equal(row.slug, compound.slug);
    assert.equal(row.name, compound.name);
    assert.deepEqual(row.molecular, JSON.parse(JSON.stringify(molecularData(compound))));
    assert.ok(row.claims.length <= 3);
    for (const claim of row.claims) {
      const original = compound.claims.find(c => c.id === claim.id)!;
      assert.equal(claim.text, original.summary ?? original.text);
    }
  }
  assert.equal((await load("unknown-record")).status, 404);
});

test("clinical trials remain separate from product indications", () => {
  const rows = clinicalClaims(compounds);
  for (const [slug, pmid, boundary] of [
    ["liraglutide", "27295427", /composite outcome/],
    ["leuprolide", "21300339", /does not establish equivalence/],
  ] as const) {
    const trial = rows.find(r => r.slug === slug && r.id === "pmid-" + pmid)!;
    assert.equal(trial.source, "PubMed");
    assert.match(trial.limitation ?? "", boundary);
    assert.ok(rows.some(r => r.slug === slug && r.source === "DailyMed"));
  }
});

test("trial reports retain their populations and limitations apart from the label", () => {
  const rows = clinicalClaims(compounds);
  for (const [slug, pmid, result, boundary] of [
    ["darbepoetin", "19880844", /stroke occurred in 101/, /rescue darbepoetin/],
    ["dulaglutide", "31189511", /12.0% with dulaglutide and 13.4%/, /All-cause mortality/],
    ["octreotide", "19704057", /14.3 months with long-acting octreotide/, /overall survival/],
    ["pegfilgrastim", "15718314", /docetaxel for breast cancer/, /open-label/],
  ] as const) {
    const record = getCompound(slug)!;
    const trial = rows.find(r => r.slug === slug && r.id === "pmid-" + pmid)!;
    assert.equal(trial.source, "PubMed");
    assert.match(trial.text, result);
    assert.match(trial.limitation ?? "", boundary);
    assert.ok(rows.some(r => r.slug === slug && r.source === "DailyMed"));
    assert.ok(record.claims.some(c => c.tier === "reference" && c.scope === "Label description"));
    assert.ok(record.claims.every(c => c.checkedOn && c.scope));
  }
});

test("lispro, epoetin and G-CSF trials retain their comparators and source scope", () => {
  for (const [slug, pmid, outcome, boundary] of [
    ["insulin-lispro", "9000704", /6\.4 hypoglycemic episodes.*7\.2/, /timing relative to meals/],
    ["epo", "17108343", /125 events versus 97/, /Both groups received epoetin alfa/],
    ["filgrastim", "1711156", /40%.*77%/, /fever with neutropenia/],
  ] as const) {
    const record = getCompound(slug)!;
    const trial = record.claims.find(c => c.id === "pmid-" + pmid)!;
    assert.equal(trial.tier, "clinical");
    assert.match(trial.text, outcome);
    assert.match(trial.limitation ?? "", boundary);
    assert.equal(trial.locator?.url, "https://pubmed.ncbi.nlm.nih.gov/" + pmid + "/#abstract");
    assert.ok(record.claims.every(c => c.checkedOn && c.scope));
  }
  const memo = getCompound("filgrastim")!.claims.find(c => c.id === "filgrastim-neutropenia")!;
  assert.equal(memo.date, "2014-06-26");
  assert.match(memo.source, /20 February 1991/);
});

test("reviewed DailyMed passages link to the cited label version", () => {
  for (const [slug, id, version] of [
    ["insulin-glargine", "glargine-lantus-indication", "6"],
    ["liraglutide", "liraglutide-victoza", "32"],
    ["insulin", "insulin-humulin", "35"],
    ["igf-1", "igf1-mecasermin", "6"],
    ["leuprolide", "leuprolide-lupron-375", "1478"],
    ["oxytocin", "oxytocin-identity", "16"],
    ["oxytocin", "oxytocin-indication", "16"],
  ]) {
    const claim = getCompound(slug)!.claims.find(c => c.id === id)!;
    assert.equal(new URL(claim.url!).searchParams.get("version"), version);
    assert.ok(claim.source.includes("SPL version " + version + "."));
    assert.ok(claim.checkedOn && claim.scope);
  }
});

test("UniProt precursor lengths remain separate from mature chain annotations", () => {
  for (const [slug, length] of [
    ["palifermin", 194], ["becaplermin", 241], ["interferon-beta", 187],
  ] as const) {
    const data = molecularData(getCompound(slug)!);
    assert.equal(data.precursorCount, length);
    assert.notEqual(data.count, length);
  }
  const egf = getCompound("egf")!;
  assert.match(compoundOpening(egf), /membrane precursor/);
  assert.match(egf.claims.find(c => c.id === "egf-uniprot")!.text, /971–1023/);
  assert.equal(molecularData(getCompound("igf-1")!).count, 70);
  assert.equal(molecularData(getCompound("igf-1-des")!).count, 67);
});

test("PubChem property claims agree with linked IDs and displayed molecular values", () => {
  for (const record of compounds) {
    const claim = record.claims.find(c => c.id === record.slug + "-pubchem");
    if (!claim) continue;
    const cid = claim.url?.match(/\/compound\/(\d+)$/)?.[1];
    assert.ok(cid && claim.checkedOn, record.slug);
    assert.ok(claim.source.includes("CID " + cid + "."));
    assert.ok(claim.text.includes("CID " + cid + ","));
    const data = molecularData(record);
    assert.ok(data.weight && data.formula, record.slug);
    // PubChem lists insulin aspart without its disulfide bonds. The label supplies the mass.
    if (record.slug === "insulin-aspart") {
      assert.equal(data.weight, 5825.8);
      assert.equal(data.formula, "C256H381N65O79S6");
      assert.match(data.weightSource?.url ?? "", /dailymed/);
      assert.match(claim.limitation ?? "", /three disulfide bonds/);
      continue;
    }
    if (record.slug === "cosyntropin") {
      assert.equal(data.weight, 2934);
      assert.match(data.weightSource?.url ?? "", /dailymed/);
      continue;
    }
    assert.equal(data.weightSource?.url, claim.url);
    assert.equal(data.formulaSource?.url, claim.url);
  }
  const salmon = getCompound("calcitonin")!;
  assert.match(salmon.claims.find(c => c.id === "calcitonin-pubchem")!.text, /salmon calcitonin/i);
});

test("passage reminders use elapsed UTC days and preserve the original dates", () => {
  const record = getCompound("insulin")!;
  const claim = { ...record.claims[0], date: "1990", checkedOn: "2026-01-01" };
  const rows = [{ ...record, claims: [claim] }];
  assert.equal(passageReport(rows, "2026-06-29").queue.length, 0);
  const due = passageReport(rows, "2026-06-30");
  assert.equal(due.queue[0].status, "due");
  assert.equal(due.checked, 1);
  assert.equal(claim.checkedOn, "2026-01-01");
  assert.throws(() => passageReport(rows, "2026-02-29"));
});

test("passage reports flag date problems and exclude placeholders", () => {
  const record = getCompound("insulin")!;
  const base = { ...record.claims[0], date: "2025-05" };
  const claims = [undefined, "2026-02-30", "2027-01-01", "2025-04-30", "2026-07-01"].map(
    (checkedOn, i) => ({ ...base, id: String(i), checkedOn }));
  const report = passageReport([{ ...record, lastReviewed: "2026-06-30",
    claims: [...claims, { ...base, placeholder: true }] }], "2026-08-01");
  assert.equal(report.total, 5);
  assert.equal(report.checked, 0);
  assert.deepEqual(report.queue.map(row => row.status), ["missing", "invalid", "invalid", "invalid", "invalid"]);
});

test("the trial methods guides cite a filed study in every worked example", () => {
  for (const [slug, next] of [
    ["primary-endpoint-not-met", "/null-results"],
    ["corrected-trial-reports", "/compounds/interferon-beta#lesson"],
    ["no-difference-vs-equivalence", "/topics/award-6-noninferiority"],
  ]) {
    const guide = guides.find(entry => entry.slug === slug)!;
    assert.equal(guide.examples.length, 3);
    assert.ok(guide.checks!.length >= 3);
    assert.equal(guide.more!.href, next);
    assert.ok(guide.searchDescription!.length <= 160);
    for (const { record, claim } of guide.examples) {
      const { url } = record.claims.find(({ id }) => id === claim)!;
      assert.ok(guide.sources!.some(({ href }) => href === url), claim);
    }
  }
});

test("quick search covers every guide by question, title and compound alias", async () => {
  const entries: JumpEntry[] = await quickJump().json();
  const only = jumpResults(entries, "", true);
  assert.deepEqual(only.map(e => e.href), guides.map(g => g.path));
  for (const guide of guides) {
    for (const query of [guide.title, guide.question]) {
      assert.equal(jumpResults(only, query, true)[0]?.href, guide.path, query);
    }
  }
  assert.equal(jumpResults(entries, "Wegovy", false)[0].href, "/compounds/semaglutide");
  assert.ok(jumpResults(entries, "Wegovy", true).some(e => e.href === "/topics/glp-1-agonists"));
  assert.equal(jumpResults(entries, "GLP1", true)[0].href, "/topics/glp-1-agonists");
  assert.equal(jumpResults(entries, "how much iron", true)[0].href, "/topics/iron-binding-capacity");
  assert.deepEqual(jumpResults(entries, "unknownquery", true), []);
});

test("a vs query matches distinct sides of a comparison in either order", async () => {
  const entries: JumpEntry[] = await quickJump().json();
  for (const query of ["insulin vs lispro", "lispro vs insulin"]) {
    const results = jumpResults(entries, query, false);
    assert.equal(results[0].href, "/compare/insulin-vs-insulin-lispro");
    assert.ok(!results.some(e => e.href === "/compare/adiponectin-vs-insulin-lispro"));
  }
});

test("direct insulin comparisons cite the same 52-week trial on both records", () => {
  for (const [pair, pmid] of [
    ["insulin-aspart-vs-semaglutide", "35546450"],
    ["insulin-degludec-vs-tirzepatide", "34370970"],
    ["insulin-lispro-vs-tirzepatide", "37786396"],
  ]) {
    const id = "pmid-" + pmid;
    assert.deepEqual(featuredPairs[pair].citations, [id, id]);
    for (const slug of pair.split("-vs-")) {
      const claim = getCompound(slug)!.claims.find(c => c.id === id)!;
      assert.equal(claim.locator?.url, "https://pubmed.ncbi.nlm.nih.gov/" + pmid + "/#abstract");
      assert.match(claim.text, /52/);
      assert.ok(claim.limitation);
    }
  }
});

test("phase 2 active comparators share the trial and retain the correct endpoint", () => {
  for (const [pair, pmid, endpoint] of [
    ["dulaglutide-vs-mazdutide", "37943529", /HbA1c.*week 20.*1\.35 points with dulaglutide/],
    ["semaglutide-vs-survodutide", "38095657", /week 16.*HbA1c.*semaglutide group averaged a 1\.47/],
    ["cagrilintide-vs-liraglutide", "34798060", /weight reductions.*week 26.*9\.0% with liraglutide/],
    ["dulaglutide-vs-retatrutide", "37385280", /HbA1c declines at week 24.*1\.41 points for dulaglutide/],
  ] as const) {
    const id = "pmid-" + pmid;
    assert.deepEqual(featuredPairs[pair].citations, [id, id]);
    for (const slug of pair.split("-vs-")) {
      const claim = getCompound(slug)!.claims.find(c => c.id === id)!;
      assert.match(claim.text, endpoint);
      assert.equal(claim.locator?.url, "https://pubmed.ncbi.nlm.nih.gov/" + pmid + "/#abstract");
    }
  }
});

test("comparisons preserve shared trial citations and study limits", () => {
  for (const [pair, pmid, context] of [
    ["fgf21-vs-insulin-glargine", "27212224", /single case/],
    ["fgf21-vs-liraglutide", "27212224", /single case/],
    ["fgf21-vs-glucagon", "38631460", /controlled insulin/],
    ["exenatide-vs-fgf21", "35723225", /cannot isolate/],
    ["adiponectin-vs-insulin-aspart", "23512415", /measured marker/],
    ["adiponectin-vs-insulin-glargine", "27150701", /ratio alone/],
    ["insulin-detemir-vs-leptin", "21593292", /aspart in both periods/],
    ["insulin-detemir-vs-resistin", "21593292", /biomarker differences/],
    ["exenatide-vs-lixisenatide", "23698396", /noninferiority margin/],
    ["exenatide-vs-insulin-detemir", "23275363", /both targets/],
    ["exenatide-vs-insulin-glargine", "16230722", /metformin and a sulfonylurea/],
    ["exenatide-vs-insulin-lispro", "25011946", /continued glargine and metformin/],
    ["insulin-glargine-vs-lixisenatide", "27222510", /preceded randomization/],
    ["insulin-glulisine-vs-lixisenatide", "27222510", /continued insulin glargine/],
    ["dulaglutide-vs-insulin-glargine", "26009229", /mealtime insulin lispro/],
    ["dulaglutide-vs-insulin-lispro", "26009229", /mealtime insulin lispro/],
    ["dulaglutide-vs-liraglutide", "25018121", /noninferiority/],
    ["insulin-glargine-vs-liraglutide", "19688338", /metformin and glimepiride/],
    ["insulin-aspart-vs-liraglutide", "24443830", /continued degludec and metformin/],
    ["insulin-degludec-vs-liraglutide", "24443830", /observational group/],
    ["insulin-detemir-vs-liraglutide", "23746555", /continued liraglutide and metformin/],
  ] as const) {
    const id = "pmid-" + pmid;
    assert.deepEqual(featuredPairs[pair].citations, [id, id]);
    for (const slug of pair.split("-vs-")) {
      const claim = getCompound(slug)!.claims.find(c => c.id === id)!;
      assert.match(claim.limitation ?? "", context);
      assert.equal(claim.locator?.url, "https://pubmed.ncbi.nlm.nih.gov/" + pmid + "/#abstract");
    }
  }
});

test("releasing factor studies distinguish growth velocity from measured IGF-1", () => {
  const pediatric = getCompound("sermorelin")!.claims.find(c => c.id === "pmid-8772599")!;
  assert.match(pediatric.text, /110 prepubertal children.*86 qualified.*7\.2 at 12 months/);
  assert.match(pediatric.limitation ?? "", /lacked a parallel control/);
  const id = "pmid-20554713";
  assert.deepEqual(featuredPairs["igf-1-vs-tesamorelin"].citations, [id, id]);
  for (const slug of ["igf-1", "tesamorelin"]) {
    const trial = getCompound(slug)!.claims.find(c => c.id === id)!;
    assert.match(trial.text, /806 adults.*−24 cm².*IGF-1.*108.*−7 ng\/mL/);
    assert.match(trial.limitation ?? "", /measured IGF-1 as a marker/);
  }
});

test("CJC-1295 comparisons distinguish measured IGF-1 from treatment", () => {
  const id = "pmid-16352683";
  assert.deepEqual(featuredPairs["cjc-1295-vs-igf-1"].citations, [id, id]);
  for (const slug of ["cjc-1295", "igf-1"]) {
    const claim = getCompound(slug)!.claims.find(c => c.id === id)!;
    assert.match(claim.text, /growth hormone.*six days.*IGF-1.*9 to 11 days/);
    assert.match(claim.limitation ?? "", /measured IGF-1 as a marker.*without DAC/);
  }
});

test("acromegaly trial distinguishes combined control, normal IGF-1 and hyperglycemia", () => {
  const id = "pmid-24423324";
  for (const pair of ["octreotide-vs-pasireotide", "igf-1-vs-pasireotide"]) {
    assert.deepEqual(featuredPairs[pair].citations, [id, id]);
  }
  for (const slug of ["igf-1", "octreotide", "pasireotide"]) {
    const trial = getCompound(slug)!.claims.find(c => c.id === id)!;
    assert.match(trial.text, /31\.3%.*pasireotide.*19\.2%.*octreotide.*normal IGF-1 and growth hormone below 2\.5 μg\/L/);
    assert.match(trial.text, /regardless of growth hormone.*38\.6% and 23\.6%/);
    assert.match(trial.limitation ?? "", /Hyperglycemia.*57\.3% with pasireotide and 21\.7% with octreotide/);
  }
});

test("abaloparatide comparison distinguishes the PTHrP analog from mature PTH", () => {
  const ids = featuredPairs["abaloparatide-vs-parathyroid-hormone"].citations;
  const analog = getCompound("abaloparatide")!.claims.find(c => c.id === ids[0])!;
  const hormone = getCompound("parathyroid-hormone")!.claims.find(c => c.id === ids[1])!;
  assert.match(analog.text, /parathyroid hormone-related peptide.*34 residues.*PTH1 receptor/);
  assert.match(hormone.text, /32–115.*84 residues/);
});

test("desmopressin comparison keeps nighttime void count separate from awakening time", () => {
  const id = featuredPairs["cosyntropin-vs-desmopressin"].citations[1];
  const trial = getCompound("desmopressin")!.claims.find(c => c.id === id)!;
  assert.match(trial.text, /190 women.*void count.*did not differ significantly.*0\.0975/);
  assert.match(trial.text, /significantly prolonged time to first awakening.*0\.0257/);
  assert.match(trial.limitation ?? "", /primary endpoint was the change in nighttime void count/);
});

test("FGF23 and teriparatide share the bone biopsy finding and its limits", () => {
  const id = "pmid-33618074";
  assert.deepEqual(featuredPairs["fgf23-vs-teriparatide"].citations, [id, id]);
  for (const slug of ["fgf23", "teriparatide"]) {
    const study = getCompound(slug)!.claims.find(c => c.id === id)!;
    assert.match(study.text, /six had repeat biopsies.*24 months.*FGF23 expression in trabecular bone/);
    assert.match(study.limitation ?? "", /cannot establish changes in circulating FGF23 or fracture risk/);
  }
});

test("DSIP comparisons distinguish recorded sleep from subjective sleep quality", () => {
  const id = "pmid-1299794";
  const study = getCompound("dsip")!.claims.find(c => c.id === id)!;
  assert.match(study.text, /16 people.*higher sleep efficiency.*no change in sleep quality/);
  assert.match(study.limitation ?? "", /weak.*placebo group/);
  for (const pair of ["dsip-vs-mots-c", "dsip-vs-shlp2"]) {
    assert.equal(featuredPairs[pair].citations[0], id);
  }
});

test("correction notices distinguish unresolved papers from reviewed studies", () => {
  assert.equal(correctionNotice("27533157")?.href, "https://pubmed.ncbi.nlm.nih.gov/28118431/");
  assert.match(correctionNotice("27533157")?.detail ?? "", /Figure 3C/);
  assert.match(correctionNotice("22397653")?.detail ?? "", /50 of 103/);
  assert.match(correctionNotice("38330987")?.detail ?? "", /32 \(10%\)/);
  for (const id of ["25018121", "7984236", "9820297"]) {
    assert.match(correctionNotice(id)?.detail ?? "", /unchanged|could not verify/);
  }
  assert.match(correctionNotice("39814420")?.detail ?? "", /0\.97 .*0\.76 to 1\.24/);
  for (const id of [undefined, "38095657", "37786396", "11371646", "28118431"]) {
    assert.equal(correctionNotice(id), undefined);
  }
});

test("comparison search resolves brand names on distinct sides of an existing pair", async () => {
  const entries: JumpEntry[] = await quickJump().json();
  const pair = "/compare/semaglutide-vs-tirzepatide";
  for (const query of ["Wegovy vs Zepbound", "Mounjaro vs. Ozempic", "tirzepatide versus Wegovy", "  OZEMPIC  VS  tirzepatide "]) {
    const results = jumpResults(entries, query, false);
    assert.equal(results[0]?.href, pair, query);
    assert.equal(results[0].name, "Semaglutide vs Tirzepatide");
    assert.equal(results.filter(entry => entry.href === pair).length, 1);
    assert.ok(!jumpResults(entries, query, true).some(entry => entry.href === pair));
  }
  for (const query of ["Ozempic vs Wegovy", "Wegovy vs approved", "metabolic vs tirzepatide", "Wegovy vs unknown"]) {
    assert.ok(!jumpResults(entries, query, false).some(entry => entry.href.startsWith("/compare/")), query);
  }
});

test("palette groups keep the top result and include matching guides and comparisons", async () => {
  const entries: JumpEntry[] = await quickJump().json();
  const { groups, total } = paletteResults(entries, "semaglutide", false);
  assert.deepEqual(groups.map(group => group.title), ["Compounds", "Clinical charts", "Evidence guides", "Comparisons"]);
  assert.equal(groups[0].items[0].href, "/compounds/semaglutide");
  assert.ok(total > 8);
  assert.equal(new Set(groups.flatMap(group => group.items.map(item => item.href))).size, 8);
  assert.deepEqual(paletteResults(entries, "wego", false).groups[0].items[0].matchedAliases, ["Wegovy"]);
  assert.equal(paletteResults(entries, "Wegovy vs Zepbound", false).groups[0].title, "Comparisons");
  assert.deepEqual(paletteResults(entries, "metabolic", false).groups.find(g => g.title === "Molecular classes")?.items[0].name, "Metabolic");
});

test("only unambiguous exact names lead to a shared compound record", async () => {
  const entries: JumpEntry[] = await quickJump().json();
  for (const query of ["Ozempic vs Wegovy", "wegovy VS. semaglutide", "Zepbound versus Mounjaro"]) {
    const { shared, groups, total } = paletteResults(entries, query, false);
    assert.equal(total, 1);
    assert.equal(shared?.name, query.startsWith("Zepbound") ? "Tirzepatide" : "Semaglutide");
    assert.equal(groups[0].items[0].href, shared?.href);
    assert.equal(paletteResults(entries, query, true).shared, undefined);
  }
  for (const query of ["Ozem vs Wegovy", "Wegovy vs unknown", "Wegovy vs Zepbound"]) {
    assert.equal(paletteResults(entries, query, false).shared, undefined);
  }
  const duplicate = { name: "Other", aliases: ["Wegovy"], href: "/compounds/other", label: "Monograph", terms: "" };
  assert.equal(paletteResults([...entries, duplicate], "Ozempic vs Wegovy", false).shared, undefined);
});

test("homepage search opens exact destinations but keeps broad queries available to browse", async () => {
  const entries: JumpEntry[] = await quickJump().json();
  for (const query of ["approved", "growth", "human", "unknownquery"]) {
    assert.equal(paletteResults(entries, query, false).destination, undefined, query);
  }
  for (const [query, href] of [
    ["Insulin", "/compounds/insulin"],
    ["wegovy", "/compounds/semaglutide"],
    ["Ozempic vs Wegovy", "/compounds/semaglutide"],
    ["Mounjaro vs Wegovy", "/compare/semaglutide-vs-tirzepatide"],
    ["Metabolic", "/classes/metabolic"],
  ]) {
    assert.equal(paletteResults(entries, query, false).destination?.href, href, query);
  }
});

test("homepage category counts include matches beyond the suggestion limit", async () => {
  const entries: JumpEntry[] = await quickJump().json();
  const all = paletteResults(entries, "insulin", false);
  assert.equal(all.categories.reduce((sum, category) => sum + category.count, 0), all.total);
  const options = { filter: "Comparisons", limit: 24 };
  const comparisons = paletteResults(entries, "insulin", false, options);
  assert.equal(comparisons.total, all.categories.find(c => c.title === "Comparisons")?.count);
  assert.deepEqual(comparisons.categories, all.categories);
  assert.equal(comparisons.groups.length, 1);
  assert.equal(comparisons.groups[0].items.length, 24);
  assert.ok(comparisons.groups[0].items.every(item => item.href.startsWith("/compare/")));
  assert.equal(comparisons.destination, undefined);
});

test("profile leads respect record status and keep cited findings available", () => {
  const sema = getCompound("semaglutide")!;
  const layout = profileLayout(sema);
  assert.equal(layout.lead, "clinical");
  assert.equal(layout.finding?.id, "semaglutide-step1");
  assert.match(layout.finding!.text, /−14\.9% at 68 weeks, compared with −2\.4%/);
  assert.equal(layout.sources.length, 9);
  assert.equal(layout.tiers.find(group => group.tier === "clinical")?.claims.length, 7);
  const labels = molecularData(sema).residueLabels!;
  assert.equal(labels.length, 31);
  assert.equal(labels[1], "Aib");
  assert.equal(labels[19], "Lys");
  const research = profileLayout(getCompound("bpc-157")!);
  assert.equal(research.lead, "structure");
  assert.equal(research.finding?.tier, "clinical");
  assert.equal(profileLayout(getCompound("ferritin-heavy")!).lead, "structure");
  assert.equal(molecularData(getCompound("igf-1-des")!).count, 67);
});

test("identity profiles omit findings and ignore placeholder studies", () => {
  const record = getCompound("semaglutide")!;
  const reference = record.claims.find(c => c.tier === "reference")!;
  const placeholder = { ...record.claims.find(c => c.tier === "clinical")!, placeholder: true };
  for (const claims of [[], [reference], [placeholder], [reference, placeholder]]) {
    const layout = profileLayout({ ...record, claims });
    assert.equal(layout.lead, "identity");
    assert.equal(layout.finding, undefined);
    assert.equal(layout.sources.length, claims.includes(reference) ? 1 : 0);
  }
});

test("trial charts require a checked matching clinical source and limitation", () => {
  const plotted = compounds.filter(c => profileLayout(c).chart);
  assert.deepEqual(plotted.map(c => c.slug).sort(), [
    "abaloparatide", "afamelanotide", "aod-9604", "becaplermin", "bremelanotide", "cagrilintide", "calcitonin", "cetrorelix", "cjc-1295", "cosyntropin", "darbepoetin", "desmopressin", "dsip", "dulaglutide", "egf", "epitalon", "epo", "etelcalcetide", "exenatide", "filgrastim", "ganirelix", "ghk-cu", "ghrp-2", "ghrp-6", "glucagon", "goserelin", "hexarelin", "hgh", "histrelin", "igf-1", "insulin", "insulin-aspart", "insulin-degludec", "insulin-detemir", "insulin-glargine", "insulin-glulisine", "insulin-lispro", "interferon-alfa", "interferon-beta", "ipamorelin", "kisspeptin-10",
    "lanreotide", "leuprolide", "linaclotide", "liraglutide", "lixisenatide", "ll-37", "mazdutide", "melanotan-ii", "nafarelin", "octreotide", "oxytocin", "palifermin", "pasireotide",
    "pegfilgrastim", "plecanatide", "retatrutide", "selank", "semaglutide", "sermorelin", "setmelanotide", "survodutide", "teduglutide", "teriparatide", "tesamorelin", "thymosin-alpha-1", "tirzepatide", "triptorelin",
  ]);
  for (const record of plotted) {
    for (const { chart, finding } of profileLayout(record).studies) {
      assert.equal(finding.id, chart.claim);
      const signs = new Set(chart.groups.map(([, n]) => Math.sign(n)));
      assert.equal(signs.size, ["38092790", "20554713"].includes(chart.publicationId) ? 2 : 1);
      assert.ok(!signs.has(0));
      for (const change of [{ url: undefined }, { checkedOn: undefined }, { limitation: undefined }, { placeholder: true }]) {
        const claims = record.claims.map(c => c.id === finding.id ? { ...c, ...change } : c);
        const layout = profileLayout({ ...record, claims });
        assert.ok(!layout.studies.some(s => s.chart.publicationId === chart.publicationId));
        assert.notEqual(layout.chart?.publicationId, chart.publicationId);
      }
    }
  }
});

test("catalog chart filter follows profile eligibility and intersects with search", async () => {
  const entries: SearchEntry[] = await catalogSearch().json();
  const filters = readFilters(new URLSearchParams("chart=1"));
  const matches = searchCatalog(entries, filters);
  assert.deepEqual(matches.map(e => e.slug), compounds.filter(c => profileLayout(c).displayChart).map(c => c.slug));
  assert.equal(readFilters(new URLSearchParams("chart=0")).chart, "");
  assert.deepEqual(searchCatalog(entries, { ...filters, q: "ozempic", cited: "1" }).map(e => e.slug), ["semaglutide"]);
  assert.deepEqual(searchCatalog(entries, { ...filters, q: "tb-500" }), []);
});

test("trial axes contain all estimates and label comparator groups explicitly", () => {
  for (const chart of trialIndex) {
    assert.equal(chart.groups.filter(([, , role]) => role === "comparator").length,
      ["33137293", "24433825"].includes(chart.publicationId) ? 0 :
      ["GetGoal Duo-2", "Cagrilintide phase 2", "Etelcalcetide trials A and B", "Linaclotide trials 303 and 01", "Afamelanotide sunlight trials", "RECONNECT"].includes(chart.trial) ? 2 : 1);
    for (const [, value] of chart.groups) {
      assert.ok(Math.abs(value) <= Math.abs(chart.scaleEnd), chart.trial);
    }
  }
});

test("study details keep total participants distinct from analysis and arm counts", () => {
  const totals = new Map<string, number | null>([
    ["17192294", 76], ["8772599", 110], ["24433825", 30], ["30256074", 13], ["16361296", 203],
    ["10.4021/jem157w", 502], ["3622582", 14], ["33280326", 75],
    ["17147644", null], ["9679884", 10], ["9389816", 109],
    ["18054932", 61], ["16352683", 42], ["9156035", 8], ["12679453", 24], ["26356395", 70],
    ["21300339", 47], ["15699539", 7], ["9509075", 33], ["21632807", 6], ["8558223", 287],
    ["33137293", 21], ["26720025", 281],
    ["27533157", 2463], ["34687253", 149], ["9000704", 1008],
    ["26132941", 168], ["31599840", 1267], ["9820297", 560],
    ["21830967", 1276], ["29949473", 29645], ["26681725", 77],
    ["20554713", 806], ["31397969", 190], ["25331030", 117],
    ["25011946", 627], ["24443830", 177], ["28097355", 1023],
    ["29902542", 167], ["17108343", 1432], ["39814420", 1106],
    ["34798060", 706], ["38330987", 387], ["38092790", 248],
    ["9589248", 382], ["10996576", 1255], ["11346808", 1637], ["22982184", 86],
    ["28169285", 1394], ["37366315", 338], ["25738668", 257], ["19880844", 4038],
    ["40353578", 751], ["25018121", 599], ["23698396", 634],
    ["25014687", 204], ["15602019", 212], ["15718314", 928],
    ["19704057", 85], ["24423324", 358], ["1711156", 211], ["28605603", 7637],
    ["18204830", 582], ["27222510", 894], ["31189511", 9901], ["28910237", 14752],
    ["26630143", 6068], ["33567185", 1961], ["34170647", 1879], ["27295427", 9340],
  ]);
  for (const chart of trialIndex) {
    const { study, publicationId } = chart;
    assert.equal(study.participants, totals.get(publicationId), chart.trial);
    for (const field of [study.population, study.design, study.endpoint, study.chartLimit]) {
      assert.ok(field.trim(), chart.trial);
    }
    totals.delete(publicationId);
  }
  assert.equal(totals.size, 0);
  const gcsf = profileLayout(getCompound("filgrastim")!).chart!.study;
  assert.match(gcsf.design, /efficacy analysis included 199/);
  const duo = profileLayout(getCompound("insulin-glulisine")!).chart!.study;
  assert.equal(duo.registryId, "NCT01768559");
  assert.match(duo.design, /298 participants to each/);
});

test("clinical chart links match the profile claim, including shared publications", async () => {
  const rows = clinicalClaims(compounds);
  const filters = { q: "", compound: "", year: "", source: "", chart: "1" };
  const chartRows = findClinical(rows, filters);
  const entries: SearchEntry[] = await catalogSearch().json();
  const catalogCharts = searchCatalog(entries, { ...emptyFilters, chart: "1" });
  assert.deepEqual([...new Set(chartRows.map(r => r.slug))].sort(), catalogCharts.map(e => e.slug).sort());
  for (const row of chartRows) {
    const { studies, observation, displayChart } = profileLayout(getCompound(row.slug)!);
    const chart = studies.find(s => s.chart.publicationId === row.chart?.publicationId)?.chart ?? observation?.chart;
    assert.equal(row.id, chart!.claim);
    assert.equal(row.chart?.trial, chart!.trial);
    assert.equal(catalogCharts.find(e => e.slug === row.slug)?.chartTrial, displayChart!.trial);
  }
  assert.deepEqual(findClinical(rows, { ...filters, q: "34170647" }).map(r => r.slug), ["semaglutide", "tirzepatide"]);
  assert.deepEqual(findClinical(rows, { ...filters, q: "STEP 1", source: "PubMed", year: "2021" })
    .map(r => r.slug), ["semaglutide"]);
  assert.deepEqual(findClinical(rows, { ...filters, q: "34170647", compound: "semaglutide" }).map(r => r.slug), ["semaglutide"]);
  assert.equal(findClinical(rows, { ...filters, chart: "0" }).length, rows.length);
  assert.deepEqual(searchCatalog(entries, { ...emptyFilters, chart: "1", q: "biochemical control" })
    .map(e => e.slug), ["octreotide", "pasireotide"]);
});

test("the sitemap lists exactly the indexable pairs and all record and class links resolve", () => {
  const slugs = new Set(compounds.map(record => record.slug));
  assert.equal(slugs.size, compounds.length);
  const members = hubs.flatMap(hub => hub.compounds.map(record => {
    assert.equal(record.molecularClass, hub.meta.id);
    return record.slug;
  }));
  assert.deepEqual(members.sort(), [...slugs].sort());
  const core = indexableComparisonPairs();
  assert.ok(core.length <= 150, "Review the sitemap budget when expanding comparison coverage");
  // Leaving search must never remove a page.
  assert.equal(reviewedComparisonPairs().length, 797);
  const paths = new Set<string>();
  for (const pair of core) {
    assert.equal(pair.tier, "core");
    assert.equal(getCompound(pair.first.slug), pair.first);
    assert.equal(getCompound(pair.second.slug), pair.second);
    assert.equal(comparisonPair(pair.second, pair.first).slugs, pair.slugs);
    paths.add("/compare/" + pair.slugs);
  }
  assert.equal(paths.size, core.length);
  assert.equal(comparisonPair(getCompound("insulin")!, getCompound("oxytocin")!).tier, "derived");
  const urls = sitemap().map(entry => new URL(entry.url).pathname);
  assert.equal(urls.length, new Set(urls).size);
  assert.deepEqual(new Set(urls.filter(path => path.startsWith("/compare/"))), paths);
  assert.ok(paths.has("/compare/semaglutide-vs-tirzepatide"));
  assert.ok(!paths.has("/compare/apoa1-vs-insulin-lispro"));
  for (const path of urls.filter(path => path.startsWith("/compounds/"))) {
    assert.ok(slugs.has(path.slice("/compounds/".length)));
  }
});

test("search suggests one spelling edit without selecting a destination", async () => {
  const entries: JumpEntry[] = await quickJump().json();
  for (const [query, slug] of [
    ["semaglutde", "semaglutide"], ["semaglutade", "semaglutide"],
    ["tirzepatidde", "tirzepatide"], ["INSULNI", "insulin"], ["ozempci", "semaglutide"],
  ]) {
    const result = paletteResults(entries, query, false);
    assert.equal(result.suggested, true, query);
    assert.equal(result.total, 0);
    assert.equal(result.destination, undefined);
    assert.equal(result.groups[0].items[0].href, "/compounds/" + slug);
  }
  assert.deepEqual(paletteResults(entries, "ozempci", false).groups[0].items[0].matchedAliases, ["Ozempic"]);
  for (const query of ["ghrp-7", "BPC-158", "insulni vs Wegovy", "semaglutide", "IGF", "unknownquery"]) {
    assert.equal(paletteResults(entries, query, false).suggested, false, query);
  }
  assert.equal(paletteResults(entries, "insulni", true).suggested, false);
});

test("search prioritizes alias prefixes and matches partial brands on either side of a pair", async () => {
  const entries: JumpEntry[] = await quickJump().json();
  for (const query of ["Moun vs Wego", "Wego versus Moun", "Tirzepatide vs Ozem"]) {
    const matches = jumpResults(entries, query, false);
    assert.equal(matches[0]?.href, "/compare/semaglutide-vs-tirzepatide", query);
  }
  const metadata = { name: "Example", label: "Monograph", href: "/compounds/example", terms: "wego" };
  assert.equal(jumpResults([metadata, ...entries], "wego", false)[0].href, "/compounds/semaglutide");
  assert.equal(jumpResults(entries, "Ozem vs Wego", false).length, 0);
});

test("quick search links every verified trial and PMID to the chart with its endpoint", async () => {
  const entries: JumpEntry[] = await quickJump().json();
  const charts = entries.filter(entry => entry.study);
  assert.equal(charts.length, trialIndex.length);
  for (const chart of trialIndex) {
    const record = getCompound(chart.arms[0])!;
    const href = chart.path;
    const entry = charts.find(item => item.href === href);
    assert.deepEqual(entry?.study, { compound: chart.arms.map(slug => getCompound(slug)!.name).join(" vs "), endpoint: chart.title, publicationId: chart.publicationId });
    for (const id of [chart.study.registryId, ...chart.study.registries?.map(r => r.id) ?? []]) {
      if (id) assert.ok(jumpResults(entries, id, false).includes(entry!), id);
    }
    for (const query of [chart.trial, chart.publicationId, `${"doi" in chart ? "DOI" : "PMID"}: ${chart.publicationId}`]) {
      assert.equal(paletteResults(entries, query, false).destination?.href, href, query);
    }
    assert.ok(jumpResults(entries, chart.title, false).includes(entry!));
    assert.equal(paletteResults(entries, record.name, false).destination?.href, "/compounds/" + record.slug);
  }
});

test("chart search understands trial spacing and keeps study numbers separate from endpoints", async () => {
  const entries: JumpEntry[] = await quickJump().json();
  const trials = (q: string) => jumpResults(entries, q, false).filter(e => e.study).map(e => e.name);
  for (const term of ["STEP1", "STEP-1", "Wegovy 68 weeks"]) {
    assert.deepEqual(trials(term), ["STEP 1"]);
  }
  assert.deepEqual(trials("weight change").sort(), ["Cagrilintide phase 2", "Mazdutide phase 2", "Retatrutide phase 2", "STEP 1", "SURMOUNT-5", "Survodutide phase 2"]);
  assert.deepEqual(trials("SURPASS 2"), ["SURPASS-2"]);
  assert.deepEqual(trials("HbA1c 40 weeks"), ["SURPASS-2"]);
  for (const term of ["STEP 2", "STEP 68", "SURPASS 40", "3356718", "Wegovy vs Zepbound"]) {
    assert.deepEqual(trials(term), [], term);
  }
  assert.ok(!jumpResults(entries, "STEP 1", true).some(e => e.study));
  const charts = paletteResults(entries, "HbA1c", false, { filter: "Clinical charts" });
  assert.equal(charts.total, 7);
  assert.equal(charts.destination, undefined);
});

test("each chart belongs to exactly one outcome and filters preserve claim scope", () => {
  const rows = clinicalClaims(compounds);
  const filters = { q: "", source: "", year: "", compound: "" };
  const all = findClinical(rows, { ...filters, chart: "1" });
  const expected = {
    "globin-variants": ["Alpha-globin genotypes in hemoglobin H disease", "Beta-globin variants in a hospital series"],
    "reference-measurements": [
      "Angiotensinogen across stages of liver disease",
      "Average serum albumin during prolonged seizures",
      "Cardiac troponin I at admission for ketoacidosis",
      "Heavy-chain ferritin in the substantia nigra",
      "Light-chain ferritin in the substantia nigra",
      "Mean serum FGF1 by cirrhosis stage",
      "Mean serum FGF2 during mania",
      "Mean serum GM-CSF before follow-up",
      "Mean serum copper-zinc SOD activity",
      "Mean serum extracellular SOD in type 2 diabetes",
      "Mean serum nerve growth factor during mania",
      "Mean serum relaxin-1 immunoassay readings",
      "Mean serum transferrin in respiratory failure",
      "Median direct renin concentration during atenolol use",
      "Median plasma high-sensitivity cardiac troponin T",
      "Median plasma lactoferrin in pediatric sepsis",
      "Median serum prolactin at diagnosis",
      "Mitochondrial ferritin staining ranges in erythroblasts",
      "Myoglobin at admission for ketoacidosis",
      "Placental growth factor by kidney function",
      "Plasma ApoE relative to total protein",
      "Plasma neuroglobin in open-angle glaucoma",
      "Plasma thyroxine-binding globulin in lung disease",
      "Plasma transthyretin during cognitive follow-up",
      "Red cell catalase activity in cataract patients",
      "SHBG at age ten by androgen receptor repeat length",
      "Serum BDNF by depression status",
      "Serum IGFBP-1 in nasopharyngeal cancer",
      "Serum IGFBP-3 in colorectal cancer",
      "Serum VEGF-B in type 2 diabetes",
      "Serum anti-Müllerian hormone by diagnosis",
      "Serum apolipoprotein A-I in Friedreich ataxia",
      "Serum interleukin-3 in major depression",
      "Serum neurotrophin-3 by depression status",
      "Serum neurotrophin-4 in anorexia nervosa",
      "Serum parathyroid hormone at hospital admission",
      "Serum stem cell factor",
      "Serum thrombopoietin on the first day of life",
      "Serum vitamin D-binding protein by menopausal status",
      "Skeletal muscle SOD2 in McArdle disease",
    ],
    "fasting-hormones": ["Fasting adiponectin across insulin periods", "Fasting leptin across insulin periods", "Fasting resistin across insulin periods", "Fasting total FGF21 over three years"],
    "blood-levels": ["Intact FGF23 by developmental stage", "Median serum SHLP2 before prostate biopsy", "Serum Humanin at hospital admission"],
    "exercise-markers": ["Circulating MOTS-c during and after cycling", "Follistatin before and after exercise training"],
    "knee-survey": ["Knee pain reports in an uncontrolled survey"],
    "ulcer-healing": ["Ulcer healing in a combination treatment report"],
    cardiovascular: ["DEVOTE", "ELIXA", "EXSCEL", "LEADER", "REWIND"],
    "visceral-fat": ["Tesamorelin pooled analysis"],
    nocturia: ["Desmopressin nocturia trial"],
    "solid-meal": ["Ipamorelin phase 2"],
    pth: ["Etelcalcetide trials A and B"],
    hba1c: ["4B", "52-week trial", "AWARD-6", "BEGIN VICTOZA ADD-ON", "GetGoal Duo-2", "GetGoal-X", "SURPASS-2"],
    weight: ["Cagrilintide phase 2", "Mazdutide phase 2", "Retatrutide phase 2", "STEP 1", "SURMOUNT-5", "Survodutide phase 2"],
    "wound-closure": ["Diabetic ulcer trial", "EGF foot ulcer trial", "HEAL LL-37"],
    hypoglycemia: ["Lispro crossover trial"],
    "death-cardiovascular": ["CHOIR"],
    mortality: ["TESTS"],
    "parenteral-support": ["STEPS"],
    "bowel-response": ["CIC3", "Linaclotide trials 303 and 01"],
    "postpartum-bleeding": ["CHAMPION"],
    sunlight: ["Afamelanotide sunlight trials"],
    desire: ["RECONNECT"],
    relapses: ["PRISMS"],
    "glucose-recovery": ["Glucagon crossover trial"],
    stroke: ["TREAT"],
    acromegaly: ["Acromegaly trial"],
    "vertebral-fractures": ["ACTIVE", "PROOF", "Vertebral fracture trial"],
    "ovarian-failure": ["POEMS"],
    "menstrual-resumption": ["PROMISE-GIM6"],
    "lh-surge": ["Cetrorelix LH surge trial", "Ganirelix insemination study"],
    "height-velocity": ["IGF-1 childhood growth study", "Sermorelin childhood growth study"],
    "serum-cortisol": ["Cosyntropin time-of-day study"],
    menarche: ["Histrelin implant follow-up"],
    "adverse-events": ["CJC-1295 safety study 1"],
    "gh-peak": ["Hexarelin day and night study"],
    "bone-mineral": ["Growth hormone and bone mineral study"],
    "scale-response": ["Selank add-on study"],
    "pelvic-pain": ["Endometriosis pain trial"],
    "meal-intake": ["GHRP-2 test meal"],
    "gh-response": ["GHRP-6 pituitary response study"],
    "lh-response": ["Kisspeptin-10 acute response study"],
    "relapse-free": ["ECOG E1684"],
    "weight-response": ["Setmelanotide POMC and LEPR trials"],
    "febrile-neutropenia": ["Docetaxel trial", "G-CSF trial"],
    "oral-mucositis": ["Transplant trial"],
    "progression-free-survival": ["CLARINET"],
    "tumor-progression": ["PROMID"],
    "serious-events": ["METAOD006"],
    "sleep-onset": ["DSIP sleep laboratory study"],
    melatonin: ["Epitalon circadian biomarker study"],
    "ulcer-area": ["GHK-Cu plantar ulcer study"],
    rigidity: ["Melanotan II crossover study"],
    "alternative-therapy": ["Nafarelin after laparoscopy"],
  };
  const publicationIds = chartEndpoints.flatMap(group => group.publicationIds);
  assert.equal(new Set(publicationIds).size, publicationIds.length);
  assert.equal(publicationIds.length, new Set(all.map(row => row.chart?.publicationId)).size);
  assert.deepEqual(chartEndpoints.map(group => group.id).sort(), Object.keys(expected).sort());
  for (const [endpoint, trials] of Object.entries(expected)) {
    const matches = findClinical(rows, { ...filters, endpoint });
    assert.deepEqual([...new Set(matches.map(row => row.chart?.trial))].sort(), trials);
    assert.deepEqual(matches, findClinical(rows, { ...filters, endpoint, chart: "1" }));
  }
  const selected = { ...filters, endpoint: "hba1c", q: "34170647", source: "PubMed", year: "2021" };
  assert.deepEqual(findClinical(rows, selected).map(row => row.slug), ["semaglutide", "tirzepatide"]);
  assert.deepEqual(findClinical(rows, { ...selected, compound: "semaglutide" }).map(row => row.slug), ["semaglutide"]);
  assert.deepEqual(findClinical(rows, { ...selected, year: "2020" }), []);
  assert.deepEqual(findClinical(rows, { ...selected, source: "FDA" }), []);
});

test("numbered compound labels stay together across search and comparison routes", async () => {
  const entries: JumpEntry[] = await quickJump().json();
  const catalog: SearchEntry[] = await catalogSearch().json();
  for (const query of ["GHRP 6", "GHRP-6", "GHRP‑6", "ghrp6"]) {
    const result = paletteResults(entries, query, false);
    assert.equal(result.destination?.href, "/compounds/ghrp-6", query);
    assert.equal(result.groups[0].items[0].name, "GHRP-6");
    assert.ok(!jumpResults(entries, query, false).some(e => e.href === "/compounds/ghrp-2"));
    const slugs = searchCatalog(catalog, { ...emptyFilters, q: query }).map(e => e.slug);
    assert.ok(slugs.includes("ghrp-6"));
    assert.ok(!slugs.includes("ghrp-2"));
  }
  assert.equal(paletteResults(entries, "GHRP 6 vs GHRP 2", false).destination?.href, "/compare/ghrp-2-vs-ghrp-6");
  assert.equal(paletteResults(entries, "IGF 1 DES", false).destination?.href, "/compounds/igf-1-des");
  assert.equal(paletteResults(entries, "GHRP 7", false).destination, undefined);
});

test("guide discovery includes research areas and only trials discussed in each guide", async () => {
  const entries: JumpEntry[] = await quickJump().json();
  const paths = (query: string) => jumpResults(entries, query, true).map(e => e.href).sort();
  for (const area of new Set(guides.map(guide => guide.area))) {
    assert.deepEqual(paths(area), guides.filter(g => g.area === area).map(g => g.path).sort());
  }
  for (const query of ["STEP 1", "step1", "STEP-1"]) {
    assert.deepEqual(paths(query), ["/topics/glp-1-agonists", "/topics/metabolic-trial-design"]);
    assert.equal(paletteResults(entries, query, false).destination?.href, "/trials/step-1");
  }
  assert.deepEqual(paths("DEVOTE"), ["/topics/insulin-analogs"]);
  assert.deepEqual(paths("SURPASS 2"), ["/topics/glp-1-agonists"]);
  assert.deepEqual(paths("SURMOUNT 5"), ["/topics/glp-1-agonists"]);
  assert.deepEqual(paths("STEP 68"), []);
  assert.deepEqual(paths("SURPASS 40"), []);
});

test("semaglutide and tirzepatide cover both direct endpoints with checked passages", () => {
  const pair = featuredPairs["semaglutide-vs-tirzepatide"];
  assert.deepEqual(pair.citations, ["pmid-40353578", "pmid-40353578"]);
  for (const [pmid, endpoint] of [["40353578", "SURMOUNT-5"], ["34170647", "SURPASS-2"]]) {
    const rows = clinicalClaims(compounds).filter(row => row.id === `pmid-${pmid}`);
    assert.deepEqual(rows.map(row => row.slug).sort(), ["semaglutide", "tirzepatide"]);
    for (const row of rows) {
      assert.ok(row.text.includes(endpoint));
      assert.ok(getCompound(row.slug)?.claims.find(c => c.id === row.id)?.checkedOn);
    }
  }
});

test("trial filters include every checked intervention and exclude background therapy and biomarkers", () => {
  const rows = clinicalClaims(compounds);
  const base = { q: "", compound: "", year: "", source: "", chart: "1" };
  for (const chart of trialIndex) {
    const matches = findClinical(rows, { ...base, q: chart.publicationId });
    assert.deepEqual(matches.map(row => row.slug).sort(), [...chart.arms].sort());
    assert.ok(matches.every(row => row.chart?.path === chart.path && row.chart.endpoint));
  }
  const filters = { ...base, q: "SURMOUNT 5", endpoint: "weight", duration: "72 weeks",
    comparator: "Head-to-head", population: "Overweight or obesity without diabetes" };
  assert.deepEqual(findClinical(rows, filters).map(r => r.slug), ["semaglutide", "tirzepatide"]);
  for (const mismatch of [{ duration: "68 weeks" }, { comparator: "Placebo-controlled" }, { population: "Type 2 diabetes" }]) {
    assert.deepEqual(findClinical(rows, { ...filters, ...mismatch }), []);
  }
  assert.deepEqual(findClinical(rows, { ...base, q: "27222510", compound: "insulin-glargine" }), []);
  assert.deepEqual(findClinical(rows, { ...base, q: "24423324", compound: "igf-1" }), []);
});

test("trial charts preserve control arms, time points and reported denominators", () => {
  const chart = (slug: string) => trialIndex.find(t => t.slug === slug)!;
  const poems = chart("poems-s0230");
  assert.equal(profileLayout(getCompound("retatrutide")!).lead, "structure");
  assert.equal(poems.comparator, "Chemotherapy alone");
  assert.equal(poems.groups[1][0], poems.comparator);
  assert.match(poems.caption, /135/);
  assert.equal(chart("retatrutide-phase-2").duration, "48 weeks");
  assert.match(chart("retatrutide-phase-2").title, /24 weeks/);
  assert.equal(chart("steps").unit, " L/week");
  for (const [slug, counts] of [["proof", [[51, 287], [70, 270]]], ["treat", [[101, 2012], [53, 2026]]]] as const) {
    assert.deepEqual(chart(slug).groups.map(([, value]) => value),
      counts.map(([events, total]) => Number((100 * events / total).toFixed(1))));
  }
});

test("phase 2 weight results preserve analysis groups and the placebo gain", () => {
  const study = (name: string) => trialIndex.find(t => t.slug === name + "-phase-2")!;
  const values = (name: string) => study(name).groups.map(([, value]) => value);
  assert.deepEqual(values("mazdutide"), [-6.7, -10.4, -11.3, 1]);
  assert.deepEqual(values("survodutide"), [-6.2, -12.5, -13.2, -14.9, -2.8]);
  assert.deepEqual(values("cagrilintide"), [-10.8, -9, -3]);
  assert.match(study("cagrilintide").caption, /assuming adherence/);
  assert.deepEqual(study("cagrilintide").arms, ["cagrilintide", "liraglutide"]);
  assert.equal(study("cagrilintide").comparator, "Active and placebo controls");
  assert.equal(study("survodutide").study.registryId, "NCT04667377");
});

test("wound healing, hemoglobin targets and sepsis retain their analysis units", () => {
  const chart = (slug: string) => trialIndex.find(t => t.slug === slug)!;
  const choir = chart("choir");
  assert.equal(choir.unit, " events");
  assert.equal(choir.comparator, "Hemoglobin targets");
  assert.deepEqual(choir.groups.map(([, n]) => n), [125, 97]);
  const egf = chart("egf-foot-ulcer");
  assert.equal(egf.duration, "Up to 12 weeks");
  assert.deepEqual(egf.groups.map(([, n]) => n), [73.2, 50.6]);
  const tests = chart("tests");
  assert.match(tests.study.design, /1,089/);
  assert.match(tests.caption, /no clear survival benefit/);
  assert.deepEqual(tests.groups.map(([, n]) => n),
    [127 / 542, 132 / 547].map(n => Number((100 * n).toFixed(1))));
});

test("insulin add-on charts exclude shared treatments and the observational arm", () => {
  const lispro = profileLayout(getCompound("insulin-lispro")!).chart!;
  const aspart = profileLayout(getCompound("insulin-aspart")!).chart!;
  assert.deepEqual(lispro.arms, ["exenatide", "insulin-lispro"]);
  assert.deepEqual(aspart.arms, ["liraglutide", "insulin-aspart"]);
  assert.deepEqual(lispro.groups.map(([, n]) => n), [-1.13, -1.10]);
  assert.deepEqual(aspart.groups.map(([, n]) => n), [-0.74, -0.39]);
  assert.equal(aspart.study.participants, 88 + 89);
  assert.match(aspart.study.chartLimit, /236/);
  for (const [slug, pmid] of [["insulin-glargine", "25011946"], ["insulin-degludec", "24443830"]]) {
    assert.equal(clinicalClaims([getCompound(slug)!]).find(row => row.id === "pmid-" + pmid)!.chart, undefined);
  }
});

test("etelcalcetide response rates use each trial’s own denominators", () => {
  const chart = profileLayout(getCompound("etelcalcetide")!).chart!;
  assert.equal(chart.study.participants, 508 + 515);
  assert.deepEqual(chart.groups.map(([label, value]) => [label, value]), [
    ["Trial A · Etelcalcetide", 188 / 254], ["Trial A · Placebo", 21 / 254],
    ["Trial B · Etelcalcetide", 192 / 255], ["Trial B · Placebo", 25 / 260],
  ].map(([label, rate]) => [label, Number((100 * Number(rate)).toFixed(1))]));
});

test("pooled CT changes and nonsignificant comparisons preserve their measures", () => {
  const chart = (slug: string) => profileLayout(getCompound(slug)!).chart!;
  const ct = chart("tesamorelin");
  assert.deepEqual(ct.arms, ["tesamorelin"]);
  assert.equal(ct.unit, " cm²");
  assert.deepEqual(ct.groups.map(([, value]) => value), [-24, 2]);
  const nocturia = chart("desmopressin");
  assert.equal(nocturia.study.registryId, "NCT02905682");
  assert.match(nocturia.table!.href, /PMC7004048\/#luts12276-tbl-0003$/);
  assert.deepEqual(nocturia.groups.map(([, value]) => value), [-1.11, -0.95]);
  assert.match(nocturia.caption, /187 women.*not statistically significant/);
  assert.match(nocturia.study.chartLimit, /−0\.34 to \+0\.03/);
  const meal = chart("ipamorelin");
  assert.equal(meal.unit, " hours");
  assert.match(meal.caption, /Median.*not statistically significant/);
  assert.deepEqual(meal.groups.map(([, value]) => value), [25.3, 32.6]);
});

test("linaclotide rates pair each study arm with its registry denominator", () => {
  const chart = profileLayout(getCompound("linaclotide")!).chart!;
  assert.deepEqual(chart.study.registries, [
    { label: "Trial 303", id: "NCT00730015" }, { label: "Trial 01", id: "NCT00765882" },
  ]);
  assert.deepEqual(chart.groups.map(([, n]) => n),
    [46 / 217, 42 / 216, 7 / 209, 34 / 213, 43 / 202, 13 / 215].map(n => Number((n * 100).toFixed(1))));
});

test("CHAMPION and glucagon keep active comparators and distinct primary outcomes", () => {
  const birth = profileLayout(getCompound("oxytocin")!).chart!;
  assert.equal(birth.comparator, "Head-to-head");
  assert.deepEqual(birth.groups.map(([, n]) => n), [14.5, 14.4]);
  assert.match(birth.caption, /500 mL or/);
  assert.match(birth.study.chartLimit, /1,000 mL/);
  const crossover = profileLayout(getCompound("glucagon")!).chart!;
  assert.equal(crossover.comparator, "Route comparison");
  assert.match(crossover.caption, /74 of 75 intranasal visits/);
  assert.deepEqual(crossover.groups.map(([, n]) => n), [98.7, 100]);
});

test("sunlight exposure keeps regional trial durations separate", () => {
  const chart = profileLayout(getCompound("afamelanotide")!).chart!;
  assert.deepEqual(chart.groups.map(([, n]) => n), [69.4, 40.8, 6, 0.8]);
  assert.match(chart.study.endpoint, /6 p\.m\. over six months.*3 p\.m\. over nine months/);
  assert.deepEqual(chart.study.registries?.map(r => r.id), ["NCT01605136", "NCT00979745"]);
});

test("RECONNECT plots desire changes by arm and separates distress", () => {
  const chart = profileLayout(getCompound("bremelanotide")!).chart!;
  assert.deepEqual(chart.groups.map(([, n]) => n), [0.54, 0.24, 0.63, 0.21]);
  assert.match(chart.study.endpoint, /Distress fell by 0\.37.*0\.29/);
  assert.match(chart.study.chartLimit, /0\.30.*0\.42/);
});

test("PRISMS presents two-year counts alongside its unresolved correction", () => {
  const chart = profileLayout(getCompound("interferon-beta")!).chart!;
  assert.equal(chart.unit, " relapses");
  assert.deepEqual(chart.groups.map(([, n]) => n), [1.82, 1.73, 2.56]);
  assert.match(chart.table!.href, /dailymed/);
  assert.match(correctionNotice(chart.publicationId)!.detail!, /could not verify/);
});

test("each named guide trial links once to its chart or dedicated trial page", () => {
  const links = guideCharts.map(({ guide, record, chart, href }) => {
    const layout = profileLayout(record);
    assert.ok(layout.studies.some(study => study.chart === chart));
    assert.equal(href, layout.chart === chart ? `/compounds/${record.slug}#clinical-chart` : chart.path);
    return [guide.slug, chart.trial].join("/");
  });
  assert.equal(new Set(links).size, links.length);
  assert.deepEqual(links.sort(), guides.flatMap(guide =>
    (guide.trials ?? []).map(name => [guide.slug, name].join("/"))).sort());
});

test("CIC3 and POEMS percentages follow the registry analysis groups in chart order", () => {
  const cic = profileLayout(getCompound("plecanatide")!).chart!;
  const poems = profileLayout(getCompound("goserelin")!).chart!;
  assert.equal(cic.study.registryId, "NCT01982240");
  assert.equal(poems.study.registryId, "NCT00068601");
  assert.deepEqual(cic.groups.map(([label, value]) => [label, value]), [
    ["Plecanatide 3 mg", 21], ["Plecanatide 6 mg", 19.5], ["Placebo", 10.2],
  ]);
  assert.match(cic.caption, /1,346/);
  assert.match(poems.caption, /135/);
  assert.deepEqual(poems.groups.map(([label, value]) => [label, value]), [
    ["Goserelin plus chemotherapy", 8], ["Chemotherapy alone", 22],
  ]);
});

test("ACTIVE and PROOF plot rounded primary comparison proportions", () => {
  const active = profileLayout(getCompound("abaloparatide")!).chart!;
  const proof = profileLayout(getCompound("calcitonin")!).chart!;
  const percent = (events: number, total: number) => Number((100 * events / total).toFixed(1));
  assert.equal(active.study.registryId, "NCT01343004");
  assert.deepEqual(active.groups, [
    ["Abaloparatide", percent(4, 690)], ["Placebo", percent(30, 711), "comparator"],
  ]);
  assert.deepEqual(proof.groups, [
    ["Nasal salmon calcitonin 200 IU", percent(51, 287)], ["Placebo", percent(70, 270), "comparator"],
  ]);
});

// The two historical audits predate these additional reports.
const followUpClaims = new Set(["pmid-33280326", "pmid-9679884", "pmid-9389816", "aod-9604-events", "pmid-18054932", "cjc-study-one-events", "pmid-9156035", "pmid-12679453", "pmid-26356395"]);

// Labels added later to document status. They sit outside both study reviews.
const labelClaims = new Set(Object.values(regulatoryClaims).flatMap(claims => claims!.map(claim => claim.id)));

test("clinical source reviews cover every original claim on the 30 profiles", () => {
  const profiles = new Set([
    "adiponectin", "aod-9604", "bpc-157", "cetrorelix", "cjc-1295", "cosyntropin",
    "dsip", "epitalon", "fgf21", "fgf23", "follistatin", "ghk-cu", "ghrp-2",
    "ghrp-6", "hexarelin", "hgh", "histrelin", "humanin", "igf-1", "insulin",
    "interferon-alfa", "kisspeptin-10", "leptin", "leuprolide", "ll-37",
    "melanotan-ii", "mots-c", "nafarelin", "selank", "sermorelin",
  ]);
  const rows = clinicalClaims(compounds).filter(row => profiles.has(row.slug) && !["pmid-9000704", "pmid-30256074", "pmid-39895162", "pmid-37991698", "pmid-34525397"].includes(row.id) && !(row.slug === "adiponectin" && row.id === "pmid-21593292") && !followUpClaims.has(row.id) && !labelClaims.has(row.id));
  assert.deepEqual(new Set(rows.map(row => row.slug)), profiles);
  assert.equal(rows.length, 43);
  assert.deepEqual(new Set(rows.map(row => row.id)), new Set(Object.keys(clinicalReviews)));
  for (const row of rows) {
    const review = clinicalReviews[row.id]!;
    assert.ok(review.context.trim());
    if (review.registry) assert.match(review.registry.id, /^NCT\d{8}$/);
    if (review.kind === "Biomarker" || review.kind === "Regulatory record") assert.ok(!row.chart || row.chart.profileOnly);
  }
  assert.match(clinicalReviews["pmid-21593292"]!.registry!.description, /terminated/);
});

test("HEAL uses adjusted rates and the lispro crossover reports recurrent episodes", () => {
  const heal = trialIndex.find(t => t.publicationId === "34687253")!;
  assert.deepEqual(heal.groups.map(g => g[1]), [26.5, 24.7, 25.3]);
  assert.match(heal.study.design, /149.*148.*144/);
  assert.match(heal.study.chartLimit, /logistic regression.*46, 48 and 50/);
  assert.match(heal.table!.href, /2018-000536-10/);
  const crossover = trialIndex.find(t => t.publicationId === "9000704")!;
  assert.deepEqual(crossover.groups.map(g => g[1]), [6.4, 7.2]);
  assert.equal(crossover.unit, " episodes");
  assert.match(crossover.study.endpoint, /per participant per 30 days/);
  assert.deepEqual(crossover.arms, ["insulin-lispro", "insulin"]);
});

test("the one-year weight threshold keeps each pivotal cohort separate", () => {
  const chart = profileLayout(getCompound("setmelanotide")!).chart!;
  assert.equal(chart.comparator, "Separate single-arm trials");
  assert.deepEqual(chart.groups, [["POMC deficiency", 80], ["LEPR deficiency", 45]]);
  assert.match(chart.caption, /8 of 10.*5 of 11/);
  assert.deepEqual(chart.study.registries, [
    { label: "POMC", id: "NCT02896192" }, { label: "LEPR", id: "NCT03287960" },
  ]);
});

test("PROMISE-GIM6 distinguishes post hoc menstrual resumption from pregnancy", () => {
  const { chart, finding } = profileLayout(getCompound("triptorelin")!).studies[0];
  assert.equal(chart.study.registryId, "NCT00311636");
  assert.deepEqual(chart.groups, [["Chemotherapy plus triptorelin", 72.6], ["Chemotherapy alone", 64, "comparator"]]);
  assert.match(chart.study.chartLimit, /post hoc.*unadjusted.*1\.28.*age-adjusted.*1\.48/);
  assert.match(finding.limitation!, /pregnancy/);
});

test("the deeper review accounts for 20 reports across 16 profiles", () => {
  const reviewed = new Set([
    "aod-9604", "cetrorelix", "cjc-1295", "dsip", "epitalon", "ghk-cu", "ghrp-2", "ghrp-6",
    "hexarelin", "hgh", "interferon-alfa", "kisspeptin-10", "leuprolide", "melanotan-ii", "nafarelin", "selank",
  ]);
  const reports = clinicalClaims(compounds).filter(r => reviewed.has(r.slug) && r.source !== "DailyMed" && !followUpClaims.has(r.id));
  assert.deepEqual(new Set(reports.map(r => r.slug)), reviewed);
  assert.equal(reports.length, 20);
  assert.equal(reports.filter(r => r.chart).length, 7);
  for (const row of reports) {
    const review = clinicalReviews[row.id]!;
    assert.equal(Boolean(review.chartGap), !row.chart, row.id);
    assert.equal(getCompound(row.slug)!.claims.find(c => c.id === row.id)!.checkedOn, "2026-12-16");
  }
});

test("study charts retain their analysis populations, measurement units and follow-up", () => {
  const chart = (slug: string) => profileLayout(getCompound(slug)!).chart!;
  const pain = chart("leuprolide");
  assert.deepEqual(pain.groups.map(g => g[1]), [-3.56, -2.53]);
  assert.match(pain.study.chartLimit, /10 and 14.*across visits/);
  assert.match(pain.table!.href, /PMC4271794\/#T3/);
  const meal = chart("ghrp-2");
  assert.equal(meal.unit, " kJ/kg");
  assert.deepEqual(meal.groups.map(g => g[1]), [136, 101.3]);
  const response = chart("ghrp-6");
  assert.equal(response.unit, " mU·min/L");
  assert.deepEqual(response.groups.map(g => g[1]), [500, 1100, 390]);
  assert.match(response.study.population, /11 people.*nine.*13/);
  assert.deepEqual(chart("kisspeptin-10").groups, [["Baseline", 4.1, "comparator"], ["30 minutes", 12.4]]);
  const melanoma = chart("interferon-alfa");
  assert.equal(melanoma.unit, " years");
  assert.deepEqual(melanoma.groups.map(g => g[1]), [1.7, 1]);
  assert.match(melanoma.study.chartLimit, /0\.73.*no longer statistically significant.*0\.82/);
});

test("follow-up evidence covers all eleven profiles while retaining the original gaps", () => {
  const profiles = new Set([
    "aod-9604", "cetrorelix", "cjc-1295", "dsip", "epitalon", "ghk-cu",
    "hexarelin", "hgh", "melanotan-ii", "nafarelin", "selank",
  ]);
  const rows = clinicalClaims(compounds).filter(r => profiles.has(r.slug) && !labelClaims.has(r.id));
  const original = rows.filter(r => !followUpClaims.has(r.id));
  assert.equal(original.length, 14);
  assert.deepEqual(new Set(original.map(r => r.slug)), profiles);
  for (const row of original) {
    const review = clinicalReviews[row.id]!;
    assert.equal(Boolean(review.chartGap), !row.chart);
    assert.ok(review.followUp?.note && review.followUp.label, row.id);
    assert.equal(new URL(review.followUp.href).protocol, "https:");
  }
  const added = rows.filter(r => followUpClaims.has(r.id));
  assert.deepEqual(new Set(added.map(row => row.id)), followUpClaims);
  assert.equal(added.filter(row => row.chart).length, 9);
  assert.match(added.find(row => row.id === "aod-9604-events")!.text, /18 of 502.*8 of 125.*3 of 127.*1 of 125.*6 of 125/);
  assert.match(clinicalReviews["pmid-16038370"]!.followUp!.note, /22 of 29.*19 of 30/);
});

test("new charts preserve condition, denominator, timing and units", () => {
  const chart = (slug: string) => profileLayout(getCompound(slug)!).chart!;
  const cetrorelix = chart("cetrorelix");
  assert.deepEqual(cetrorelix.groups.map(g => g[1]), [6 / 31, 13 / 30].map(n => Math.round(n * 1000) / 10));
  assert.deepEqual(chart("cjc-1295").groups.map(g => g[1]), [33 / 35, 2 / 7].map(n => Math.round(n * 100)));
  assert.equal(chart("cjc-1295").claim, "cjc-study-one-events");
  assert.equal(chart("igf-1").claim, "pmid-17192294");
  assert.equal(chart("hexarelin").unit, " μg/L");
  assert.deepEqual(chart("hexarelin").groups.map(g => g[1]), [61.2, 58.2]);
  assert.deepEqual(chart("hgh").groups.map(g => g[1]), [6, 2.4]);
  assert.equal(chart("selank").duration, "14 days");
  assert.deepEqual(chart("selank").groups.map(g => g[1]), [40, 23]);
});

test("six profile charts preserve their source, reference group and analysis limits", () => {
  const chart = (slug: string) => profileLayout(getCompound(slug)!).chart!;
  const values = (slug: string) => chart(slug).groups.map(([, value]) => value);
  assert.equal(chart("aod-9604").publicationId, "10.4021/jem157w");
  assert.match(chart("aod-9604").table!.href, /#outT2$/);
  assert.deepEqual(values("aod-9604"), [3 / 127, 1 / 125, 6 / 125, 8 / 125].map(n => Math.round(n * 1000) / 10));
  assert.deepEqual(values("dsip"), [58.4, 38.9, 27.6]);
  assert.match(chart("dsip").table!.href, /193344\/download#page=26/);
  assert.deepEqual(chart("epitalon").groups, [["Baseline", 1, "comparator"], ["Day 20", 1.7]]);
  assert.match(chart("epitalon").study.design, /40 women.*only the AEDG group/);
  assert.equal(chart("ghk-cu").study.participants, null);
  assert.deepEqual(values("ghk-cu"), [98.5, 60.8]);
  assert.match(chart("ghk-cu").study.endpoint, /Median percentage.*area/);
  assert.deepEqual(values("melanotan-ii"), [38, 3]);
  assert.equal(chart("melanotan-ii").unit, " min");
  assert.deepEqual(values("nafarelin"), [31, 57]);
  assert.match(chart("nafarelin").study.chartLimit, /93 of 109/);
});

test("clinical charts distinguish cohort counts, growth rates and stimulated measurements", () => {
  const study = (slug: string) => profileLayout(getCompound(slug)!).studies[0];
  const values = (slug: string) => study(slug).chart.groups.map(([, value]) => value);
  const { chart, finding } = study("histrelin");
  assert.deepEqual(values("histrelin"), [26, 4]);
  assert.equal(chart.study.participants, 30);
  assert.match(finding.text, /24 with known dates averaged 12\.75 months/);
  assert.match(finding.locator!.url, /PMC4096830\/#S8$/);
  assert.deepEqual(values("sermorelin"), [4.1, 8, 7.2]);
  assert.match(study("sermorelin").chart.study.design, /110 treated children, 86/);
  assert.deepEqual(values("igf-1"), [2.8, 8]);
  for (const slug of ["igf-1", "sermorelin"]) {
    assert.equal(study(slug).chart.unit, " cm/year");
    assert.deepEqual(study(slug).chart.groups[0].slice(2), ["comparator"]);
  }
  assert.deepEqual(values("ganirelix"), [4 / 103, 28 / 100].map(n => Math.round(n * 1000) / 10));
  assert.equal(study("ganirelix").finding.id, "pmid-16361296");
  assert.match(study("ganirelix").chart.study.chartLimit, /preceded treatment/);
  assert.equal(study("cosyntropin").finding.id, "pmid-30256074");
  assert.deepEqual(values("cosyntropin"), [21.33, 21.08]);
  assert.equal(study("cosyntropin").chart.unit, " μg/dL");
});

test("profile charts stay with checked claims and outside the trial intervention index", () => {
  const estimates: Record<string, number[]> = {
    "bpc-157": [11, 1], semax: [89.5, 30.8], "mots-c": [1, 1.6, 1.5],
    humanin: [157.77, 124.22, 67.17], shlp2: [241, 361.5],
    adiponectin: [13650.2, 13680.4], leptin: [10.83, 9.45], resistin: [9.46, 11.83],
    fgf21: [492.6, 563.5, 538.9, 331.9], fgf23: [49.7, 34.9, 47.2, 39.4],
    follistatin: [50.52, 64.79, 50, 48.16],
  };
  for (const [slug, values] of Object.entries(estimates)) {
    const record = getCompound(slug)!;
    const layout = profileLayout(record);
    const { chart, finding } = layout.observation!;
    assert.equal(layout.lead, "structure");
    assert.equal(layout.chart, undefined);
    assert.equal(layout.finding, finding);
    assert.equal(chart.path, "/compounds/" + slug + "#clinical-chart");
    assert.deepEqual(chart.groups.map(g => g[1]), values, slug);
    assert.ok(values.every(n => n <= chart.scaleEnd));
    assert.equal(finding.checkedOn, "2026-12-16");
    assert.equal(chartEndpoints.find(group => group.publicationIds.includes(chart.pmid))?.id, chart.endpoint);
    for (const patch of [{ url: undefined }, { checkedOn: undefined }, { limitation: undefined }, { placeholder: true }]) {
      const claims = record.claims.map(c => c.id === finding.id ? { ...c, ...patch } : c);
      assert.equal(profileLayout({ ...record, claims }).displayChart, undefined);
    }
  }
  const rows = clinicalClaims(compounds);
  const markers = rows.filter(row => row.chart?.publicationId === "21593292");
  assert.deepEqual(markers.map(row => row.slug).sort(), ["adiponectin", "leptin", "resistin"]);
  assert.equal(rows.find(row => row.slug === "exenatide" && row.id === "pmid-35723225")!.chart, undefined);
});

test("human protein measurements stay scoped to the measured protein and sample", () => {
  assert.equal(Object.keys(humanStudies).length, 42);
  assert.equal(Object.values(humanStudies).filter(s => s.chart).length, 42);
  for (const [slug, study] of Object.entries(humanStudies)) {
    const record = getCompound(slug)!;
    const layout = profileLayout(record);
    assert.equal(layout.lead, "structure", slug);
    assert.equal(layout.finding?.id, "pmid-" + study.pmid, slug);
    assert.equal(layout.chart, undefined);
    assert.equal(Boolean(layout.displayChart), Boolean(study.chart));
    if (!study.chart) continue;
    const { groups, scaleEnd } = study.chart;
    assert.ok(groups.length >= 2 && groups.every(([, n]) => n > 0 && n <= scaleEnd));
    assert.equal(profileLayout({ ...record, claims: record.claims.filter(c => c.id !== layout.finding?.id) }).displayChart, undefined);
  }
  assert.deepEqual(humanStudies.bdnf.chart!.groups.map(g => g[1]), [18.82, 22.1]);
  assert.deepEqual(humanStudies["nt-3"].chart!.groups.map(g => g[1]), [133.31, 56.04]);
  assert.equal(humanStudies.myoglobin.chart!.unit, " μg/dL");
  assert.equal(humanStudies["cardiac-troponin-i"].chart!.unit, " ng/dL");
});

test("follow-up charts retain prior evidence and preserve observed range endpoints", () => {
  for (const [slug, previous, current] of [
    ["relaxin-1", "38739617", "31231242"],
    ["nt-4", "25076171", "23221923"],
    ["fgf1", "33715934", "35070009"],
  ]) {
    const record = getCompound(slug)!;
    assert.ok(record.claims.some(c => c.id === "pmid-" + previous));
    assert.equal(profileLayout(record).finding?.id, "pmid-" + current);
  }
  const ranges = humanStudies["mitochondrial-ferritin"].chart!;
  assert.equal(ranges.unit, "%");
  assert.deepEqual(ranges.groups.map(([, high, , low]) => [low, high]), [[0, 10], [82, 90], [36, 84]]);
});


test("the eight architecture pilots resolve every feature to a filed reference", () => {
  const expected = {
    hgh: [191, 22125], "igf-1": [70, 7649], insulin: [51, 5808], oxytocin: [9, 1007.2],
    semaglutide: [31, 4113.58], tirzepatide: [39, 4813.53], "bpc-157": [15, 1419.5],
    "ghk-cu": [3, undefined],
  } as const;
  assert.deepEqual(Object.keys(architecturePilot).sort(), Object.keys(expected).sort());
  for (const [slug, [count, weight]] of Object.entries(expected)) {
    const record = getCompound(slug)!;
    const architecture = architectureFor(record);
    assert.ok(architecture, slug);
    assert.equal(architecture.molecular.count, count, slug);
    assert.equal(architecture.molecular.weight, weight, slug);
    assert.ok(architecture.sequenceClaim.url, slug);
    for (const feature of architecture.features) {
      assert.ok(record.claims.some(claim => claim.id === feature.claimId && claim.tier === "reference" && !claim.placeholder), slug);
    }
    assert.equal(architectureFor({ ...record, claims: record.claims.filter(c => c.id !== architecture.sequenceClaimId) }), undefined, slug);
  }
  assert.deepEqual(architectureFor(getCompound("insulin")!)?.tracks.map(t => t.residues.length), [21, 30]);
  assert.equal(architectureFor(getCompound("ferritin-heavy")!)?.cohort, "redox");
});

test("the second architecture cohort resolves 16 filed backbones and preserves the pilot", () => {
  const expected = {
    liraglutide: [31, undefined], retatrutide: [39, undefined], mazdutide: [34, undefined],
    survodutide: [29, undefined], cagrilintide: [37, undefined], sermorelin: [29, 3357.9],
    tesamorelin: [44, undefined], "cjc-1295": [30, 3647.2], "aod-9604": [16, 1815.1],
    "hgh-fragment-176-191": [16, 1799.1], afamelanotide: [13, 1646.8], setmelanotide: [8, 1117.3],
    bremelanotide: [7, 1025.2], "melanotan-ii": [7, 1024.2], "igf-1-lr3": [83, undefined],
    "igf-1-des": [67, undefined],
  } as const;
  assert.deepEqual(Object.keys(architectureExpansion).sort(), Object.keys(expected).sort());
  assert.equal(Object.keys(architecturePilot).length, 8);
  for (const [slug, [count, weight]] of Object.entries(expected)) {
    const record = getCompound(slug)!;
    const a = architectureFor(record);
    assert.ok(a, slug);
    assert.equal(a.cohort, "expansion", slug);
    assert.equal(a.molecular.count, count, slug);
    assert.equal(a.tracks.reduce((n, track) => n + track.residues.length, 0), count, slug);
    assert.equal(a.molecular.weight, weight, slug);
    assert.equal(!!a.massClaim, weight !== undefined, slug);
    assert.ok(a.sequenceClaim.checkedOn, slug);
    for (const feature of a.features) {
      const claim = record.claims.find(c => c.id === feature.claimId);
      assert.ok(claim?.checkedOn && claim.url && claim.tier === "reference" && !claim.placeholder, slug);
    }
    assert.equal(architectureFor({ ...record, claims: record.claims.map(c =>
      c.id === a.sequenceClaimId ? { ...c, checkedOn: undefined } : c) }), undefined, slug);
    assert.equal(architectureEdited(slug), "2026-12-28");
    assert.equal(profileModified(record), "2026-12-28");
    assert.ok(recordChangelog(record).some(item => item.date === "2026-12-28" &&
      item.text === "Molecular architecture diagram added"), slug);
  }
  for (const slug of Object.keys(architecturePilot)) {
    assert.equal(architectureFor(getCompound(slug)!)?.cohort, "pilot");
    assert.equal(architectureEdited(slug), undefined);
  }
  const retatrutide = getCompound("retatrutide")!;
  assert.equal(architectureFor({ ...retatrutide, claims: retatrutide.claims.map(c =>
    c.id === "retatrutide-identity" ? { ...c, sequence: c.sequence!.replace("Asp-Lys-Lys", "Asp-Lys-Arg") } : c) }), undefined);
  for (const slug of ["bremelanotide", "melanotan-ii"]) {
    const a = architectureFor(getCompound(slug)!)!;
    assert.equal(a.features.filter(f => f.kind === "ring").length, 1);
    assert.equal(a.features.filter(f => f.kind === "bond").length, 0);
  }
  assert.ok(architectureFor(getCompound("igf-1-lr3")!)?.numbering.includes("PDB 3LRI chain A"));
  assert.equal(architectureFor(getCompound("ferritin-heavy")!)?.cohort, "redox");
});

test("discovery links cover only reviewed catalog relationships, without duplicate destinations", () => {
  const indexed = new Set(indexableComparisonPairs().map(pair => `/compare/${pair.slugs}`));
  for (const record of compounds) {
    const groups = recordDiscovery(record);
    const links = groups.flatMap(group => group.links);
    assert.equal(new Set(links.map(link => link.href)).size, links.length, record.slug);
    assert.deepEqual(links.filter(link => link.href.startsWith("/topics/")).map(link => link.href).sort(),
      guides.filter(guide => guide.records.includes(record)).map(guide => guide.path).sort(), record.slug);
    const expectedTrials = profileLayout(record).studies.map(({ chart }) => chart.path);
    assert.deepEqual(links.filter(link => link.href.startsWith("/trials/")).map(link => link.href), expectedTrials, record.slug);
    for (const { href } of links.filter(link => link.href.startsWith("/compare/"))) {
      assert.ok(indexed.has(href), href);
      assert.ok(href.slice("/compare/".length).split("-vs-").includes(record.slug), href);
    }
  }
  const semaglutide = recordDiscovery(getCompound("semaglutide")!).flatMap(group => group.links);
  for (const href of ["/trials/step-1", "/trials/surpass-2", "/topics/glp-1-agonists", "/compare/semaglutide-vs-tirzepatide"]) {
    assert.ok(semaglutide.some(link => link.href === href), href);
  }
  assert.ok(!recordDiscovery(getCompound("bpc-157")!).some(group => group.label === "Clinical trial records"));
});

test("study and guide discovery is reciprocal and comparisons require both checked study arms", () => {
  for (const guide of guides) {
    for (const chart of studiesForGuide(guide)) {
      assert.ok(trialIndex.includes(chart));
      assert.ok(guide.trials?.includes(chart.trial));
      assert.ok(trialDiscovery(chart).flatMap(group => group.links).some(link => link.href === guide.path));
    }
  }
  for (const chart of trialIndex) {
    const links = trialDiscovery(chart).flatMap(group => group.links);
    assert.equal(new Set(links.map(link => link.href)).size, links.length, chart.slug);
    for (const { href } of links.filter(link => link.href.startsWith("/compare/"))) {
      const [a, b] = href.slice("/compare/".length).split("-vs-").map(getCompound);
      assert.ok(a && b && isIndexablePair(a, b) && studiesForPair(a, b).includes(chart), href);
    }
  }
  const semaglutide = getCompound("semaglutide")!, tirzepatide = getCompound("tirzepatide")!;
  assert.deepEqual(studiesForPair(semaglutide, tirzepatide).map(chart => chart.slug).sort(), ["surmount-5", "surpass-2"]);
  const step = trialIndex.find(chart => chart.slug === "step-1")!;
  assert.ok(!trialDiscovery(step).some(group => group.label === "Compare compound records"));
});

test("the third architecture cohort resolves checked sequences without filling evidence gaps", () => {
  const expected = {
    "insulin-lispro": [51, undefined], "insulin-aspart": [51, 5825.8], "insulin-glargine": [53, undefined],
    ipamorelin: [5, 711.9], "ghrp-2": [6, 818], "ghrp-6": [6, 873],
    hexarelin: [6, 887], "kisspeptin-10": [10, 1302.4],
  };
  assert.deepEqual(Object.keys(architectureCoverage).sort(), Object.keys(expected).sort());
  for (const [slug, [count, mass]] of Object.entries(expected)) {
    const record = getCompound(slug)!;
    const a = architectureFor(record)!;
    assert.equal(a.cohort, "coverage", slug);
    assert.equal(a.molecular.count, count, slug);
    assert.equal(a.molecular.weight, mass, slug);
    assert.equal(a.massClaim !== undefined, mass !== undefined, slug);
    assert.equal(architectureEdited(slug), "2026-12-28");
    assert.equal(architectureFor({ ...record, claims: record.claims.filter(c => c.id !== a.sequenceClaimId) }), undefined);
    for (const feature of a.features) assert.ok(record.claims.some(c => c.id === feature.claimId && c.checkedOn));
  }
  assert.deepEqual(architectureFor(getCompound("insulin-glargine")!)?.tracks.map(t => t.residues.length), [21, 32]);
  for (const slug of Object.keys(structuralReviewQueue)) {
    assert.equal(architectureFor(getCompound(slug)!), undefined, slug);
  }
});

test("structural provenance gates all seven new records on the checked molecule-specific passage", () => {
  const expected = {
    "insulin-glulisine": [51, 5823], "insulin-detemir": [50, 5917], "insulin-degludec": [50, 6104],
    leuprolide: [9, 1209.4], triptorelin: [10, 1311.4], octreotide: [8, 1019.3], lanreotide: [8, 1096.3],
  };
  assert.deepEqual(Object.keys(architectureProvenance).sort(), Object.keys(expected).sort());
  for (const [slug, [count, mass]] of Object.entries(expected)) {
    const record = getCompound(slug)!;
    const a = architectureFor(record)!;
    assert.equal(a.cohort, "provenance", slug);
    assert.equal(a.molecular.count, count, slug);
    assert.equal(a.molecular.weight, mass, slug);
    assert.equal(a.provenance, structuralEvidence[slug], slug);
    assert.equal(a.sequenceClaim.checkedOn, "2026-12-28", slug);
    assert.equal(structuralEvidenceFor(record), structuralEvidence[slug]);
    for (const patch of [{ checkedOn: undefined }, { date: "2020-01-01" }, { url: "https://example.com" },
      { text: "Changed passage" }, { locator: undefined }, { sequence: "Gly" }, { tier: "clinical" as const }, { placeholder: true }]) {
      const changed = { ...record, claims: record.claims.map(c => c.id === a.sequenceClaimId ? { ...c, ...patch } : c) };
      assert.equal(architectureFor(changed), undefined, slug);
    }
    assert.equal(architectureFor({ ...record, claims: record.claims.filter(c => c.id !== a.massClaimId) }), undefined, slug);
    assert.equal(architectureFor({ ...record, claims: record.claims.map(c => c.id === a.massClaimId ? { ...c, url: "https://example.com", locator: undefined } : c) }), undefined, slug);
  }
  assert.deepEqual(architectureFor(getCompound("leuprolide")!)?.tracks[0].residues,
    ["pGlu", "H", "W", "S", "Y", "D-Leu", "L", "R", "P"]);
  assert.equal(architectureFor(getCompound("octreotide")!)?.tracks[0].residues[7], "Thr-ol");
  assert.equal(architectureFor(getCompound("triptorelin")!)?.molecular.weight, 1311.4);
  assert.equal(applyInsulinDelta(INSULIN_CHAINS[1].sequence, [{ position: 30, from: "T", to: "" }])?.length, 29);
  assert.equal(applyInsulinDelta(INSULIN_CHAINS[1].sequence, [{ position: 30, from: "K", to: "" }]), undefined);
  assert.equal(applyInsulinDelta(INSULIN_CHAINS[1].sequence, [{ position: 30, from: "T", to: "" }, { position: 30, from: "T", to: "" }]), undefined);
  const report = structuralProvenanceReport(compounds);
  assert.deepEqual(report.errors, []);
  assert.equal(report.records, 125);
  assert.equal(report.illustrated, 125);
  assert.equal(report.sourceVerified, 125);
  assert.equal(report.queue.length, 0);
  assert.equal(report.rows.filter(row => row.status === "previously-reviewed").length, 0);
  assert.ok(structuralProvenanceReport(compounds.filter(c => c.slug !== "insulin")).errors.length > 0);
});

test("backbone reviews preserve the original claim and reject source or mass drift", () => {
  const early = { ...architecturePilot, ...architectureExpansion, ...architectureCoverage };
  assert.deepEqual(Object.keys(backboneReviews).sort(), Object.keys(early).sort());
  for (const slug of Object.keys(early)) {
    const record = getCompound(slug)!;
    const a = architectureFor(record)!;
    assert.ok(a.provenance && "review" in a.provenance, slug);
    assert.match(a.provenance.review.url, /^https:\/\//);
    assert.ok(a.provenance.review.passage && a.provenance.form, slug);
    assert.equal(a.provenance.massUrl, a.molecular.weightSource?.url);
    for (const patch of [{ text: "Changed" }, { url: "https://example.org/" }, { checkedOn: undefined }]) {
      assert.equal(architectureFor({ ...record, claims: record.claims.map(c =>
        c.id === a.sequenceClaimId ? { ...c, ...patch } : c) }), undefined, slug);
    }
    if (a.massClaimId) assert.equal(architectureFor({ ...record, claims: record.claims.map(c =>
      c.id === a.massClaimId ? { ...c, locator: undefined, url: "https://example.org/" } : c) }), undefined, slug);
  }
});

test("the molecular atlas includes only resolved monograph architectures and filed annotations", async () => {
  const atlas = molecularAtlas();
  assert.equal(atlas.length, 125);
  assert.deepEqual(atlas.map(({ record }) => record.slug).sort(),
    [...Object.keys(architecturePilot), ...Object.keys(architectureExpansion), ...Object.keys(architectureCoverage), ...Object.keys(architectureProvenance), ...Object.keys(architectureChemistry), ...Object.keys(architectureNamed), ...Object.keys(architectureTherapeutic), ...Object.keys(architectureMature), ...Object.keys(architectureNeurotrophic), ...Object.keys(architectureFgf), ...Object.keys(architectureIgfbp), ...Object.keys(architectureGlobin), ...Object.keys(architectureRedox), ...Object.keys(architectureCarrier), ...Object.keys(architectureHematopoietic), ...Object.keys(architectureCardiac), ...Object.keys(architectureRegulatory), ...Object.keys(architectureIdentity)].sort());
  const entries = atlas.map(({ index }) => index);
  for (const { record, architecture, index } of atlas) {
    assert.equal(index.slug, record.slug);
    assert.equal(index.backbone, architecture.tracks.length > 1 ? "multiple" : "single");
    assert.deepEqual(index.features, [...new Set(architecture.features.map(feature => feature.kind))]);
    for (const claimId of [architecture.sequenceClaimId, ...architecture.features.map(feature => feature.claimId)]) {
      assert.ok(record.claims.some(claim => claim.id === claimId && claim.checkedOn && claim.tier === "reference"), claimId);
    }
  }
  const search = (filters: Partial<typeof emptyAtlasFilters>) =>
    filterAtlas(entries, { ...emptyAtlasFilters, ...filters }).map(entry => entry.slug);
  assert.equal(search({}).length, 125);
  assert.deepEqual(search({ backbone: "multiple" }).sort(), ["becaplermin", "dulaglutide", "insulin", "insulin-aspart", "insulin-degludec", "insulin-detemir", "insulin-glargine", "insulin-glulisine", "insulin-lispro", "relaxin-1"]);
  assert.deepEqual(search({ feature: "ring" }).sort(), ["bremelanotide", "melanotan-ii", "pasireotide"]);
  assert.deepEqual(search({ family: "Melanocortin", feature: "bond" }), ["setmelanotide"]);
  assert.deepEqual(search({ query: "Lys17" }), ["retatrutide"]);
  assert.deepEqual(search({ query: "GHK-Cu" }), ["ghk-cu"]);
  assert.deepEqual(search({ query: "PDB 3LRI" }), ["igf-1-lr3"]);
  assert.ok(search({ query: "Aib" }).includes("semaglutide"));
  assert.deepEqual(search({ family: "Melanocortin", backbone: "multiple" }), []);
  assert.deepEqual(search({ query: "unfiled-structure" }), []);
  const pages = sitemap().map(entry => new URL(entry.url).pathname);
  assert.equal(pages.filter(path => path === "/molecular-atlas").length, 1);
  const jump: JumpEntry[] = await quickJump().json();
  assert.ok(jump.some(entry => entry.href === "/molecular-atlas"));
});

test("comparative architecture covers reviewed dual diagrams without expanding indexation", () => {
  const pairs = reviewedComparisonPairs().filter(({ first, second }) => !!comparativeArchitecture(first, second));
  assert.equal(pairs.length, 797);
  const indexed = atlasComparisonPairs();
  assert.equal(indexed.length, 146);
  assert.deepEqual(indexed.map(pair => pair.slugs),
    indexableComparisonPairs().filter(({ first, second }) => !!comparativeArchitecture(first, second)).map(pair => pair.slugs));
  const indexedPaths = new Set(sitemap().map(item => new URL(item.url).pathname));
  for (const { first, second, slugs } of indexed) {
    assert.ok(isIndexablePair(first, second));
    assert.ok(indexedPaths.has("/compare/" + slugs));
  }
  let aligned = 0;
  for (const { first, second } of pairs) {
    const comparison = comparativeArchitecture(first, second)!;
    const alignment = comparison.alignment;
    if (!alignment) continue;
    aligned++;
    for (const side of ["first", "second"] as const) {
      type Residue = NonNullable<(typeof alignment.columns)[number]["first"]>;
      const residues: Residue[] = alignment.columns.flatMap(c => c[side] ? [c[side]!] : []);
      for (const track of comparison[side].tracks) {
        const chain: Residue[] = alignment.method === "insulin_chains" ? residues.filter(r => r.chain === track.name) : residues;
        assert.deepEqual(chain.map(r => r.token), track.residues);
        assert.deepEqual(chain.map(r => r.position), chain.map((_, index) => index + 1));
      }
    }
    assert.equal(Object.values(alignment.counts).reduce((n, count) => n + count, 0), alignment.columns.length);
  }
  assert.equal(aligned, 83);
  const first = getCompound("semaglutide")!, second = getCompound("tirzepatide")!;
  assert.equal(comparativeArchitecture({ ...first, claims: first.claims.filter(c => c.id !== "semaglutide-identity") }, second), undefined);
  assert.equal(comparativeArchitecture(first, getCompound("oxytocin")!), undefined);
  assert.equal(comparativeArchitecture(getCompound("cagrilintide")!, first)?.alignment, undefined);
  assert.equal(comparativeArchitecture(getCompound("hgh")!, getCompound("tesamorelin")!)?.alignment, undefined);
});

test("token alignments preserve nonstandard residues and local positions in mapped variants", () => {
  assert.deepEqual(alignTokenPair(["Aib", "A", "D-Phe"], ["Aib", "D-Phe"]), [
    ["Aib", "A", "D-Phe"], ["Aib", null, "D-Phe"],
  ]);
  const align = (a: string, b: string) => comparativeArchitecture(getCompound(a)!, getCompound(b)!)!.alignment!;
  const lispro = align("insulin", "insulin-lispro");
  assert.equal(lispro.method, "insulin_chains");
  assert.deepEqual(lispro.counts, { match: 49, different: 2, first_only: 0, second_only: 0 });
  assert.deepEqual(lispro.differences.map(d => d.second), [[{ position: 28, token: "K", chain: "Chain B" }], [{ position: 29, token: "P", chain: "Chain B" }]]);
  const glargine = align("insulin", "insulin-glargine");
  assert.deepEqual(glargine.counts, { match: 50, different: 1, first_only: 0, second_only: 2 });
  assert.deepEqual(glargine.differences[0].second, [{ position: 21, token: "G", chain: "Chain A" }]);
  assert.deepEqual(glargine.differences[1].second, [{ position: 31, token: "R", chain: "Chain B" }, { position: 32, token: "R", chain: "Chain B" }]);
  assert.equal(align("ghrp-6", "hexarelin").counts.different, 1);
  const detemir = align("insulin", "insulin-detemir");
  assert.deepEqual(detemir.counts, { match: 50, different: 0, first_only: 1, second_only: 0 });
  assert.deepEqual(detemir.differences[0].first, [{ position: 30, token: "T", chain: "Chain B" }]);
  assert.deepEqual(align("insulin-degludec", "insulin-detemir").counts, { match: 50, different: 0, first_only: 0, second_only: 0 });
  assert.deepEqual(align("insulin", "insulin-glulisine").counts, { match: 49, different: 2, first_only: 0, second_only: 0 });
  assert.equal(align("leuprolide", "triptorelin").method, "global");
  assert.equal(align("lanreotide", "octreotide").counts.different, 4);
  const fragment = align("hgh", "hgh-fragment-176-191");
  assert.equal(fragment.method, "hgh_window");
  assert.deepEqual(fragment.counts, { match: 16, different: 0, first_only: 175, second_only: 0 });
  assert.equal(fragment.columns[175].first?.position, 176);
  assert.equal(fragment.columns[175].second?.position, 1);
  assert.equal(fragment.differences.length, 1);
  assert.deepEqual(align("aod-9604", "hgh-fragment-176-191").differences, [{
    kind: "different", first: [{ position: 1, token: "Y" }], second: [{ position: 1, token: "F" }],
  }]);
  const lr3 = align("igf-1", "igf-1-lr3");
  assert.deepEqual(lr3.counts, { match: 68, different: 2, first_only: 0, second_only: 13 });
  assert.deepEqual(lr3.differences.filter(d => d.kind === "different"), [
    { kind: "different", first: [{ position: 3, token: "E" }], second: [{ position: 16, token: "R" }] },
    { kind: "different", first: [{ position: 39, token: "P" }], second: [{ position: 52, token: "C" }] },
  ]);
  assert.deepEqual(align("igf-1", "igf-1-des").counts, { match: 67, different: 0, first_only: 3, second_only: 0 });
  assert.deepEqual(align("bremelanotide", "melanotan-ii").counts, { match: 7, different: 0, first_only: 0, second_only: 0 });
  const incretin = align("semaglutide", "tirzepatide");
  assert.ok(incretin.columns.some(c => c.first?.token === "Aib" && c.second?.token === "Aib"));
  assert.ok(incretin.columns.some(c => c.second?.token === "Aib" && c.kind === "different"));
});

test("advanced peptide chemistry preserves source-specific residues, termini and closed topology", () => {
  const expected = {
    goserelin: [10, 1269.4, ["pGlu", "H", "W", "S", "Y", "D-Ser(tBu)", "L", "R", "P", "AzaGly"]],
    histrelin: [9, 1323.5, ["pGlu", "H", "W", "S", "Y", "D-His(Bn)", "L", "R", "P"]],
    nafarelin: [10, 1322.5, ["pGlu", "H", "W", "S", "Y", "D-2-Nal", "L", "R", "P", "G"]],
    cetrorelix: [10, 1431, ["D-2-Nal", "D-4-Cl-Phe", "D-3-Pal", "S", "Y", "D-Cit", "L", "R", "P", "D-Ala"]],
    ganirelix: [10, 1570.3, ["D-2-Nal", "D-4-Cl-Phe", "D-3-Pal", "S", "Y", "D-hArg(Et2)", "L", "hArg(Et2)", "P", "D-Ala"]],
    pasireotide: [6, 1047.2, ["Hyp(AEC)", "Phg", "D-Trp", "K", "Tyr(Bn)", "F"]],
  };
  assert.deepEqual(Object.keys(architectureChemistry).sort(), Object.keys(expected).sort());
  for (const [slug, [count, mass, tokens]] of Object.entries(expected)) {
    const record = getCompound(slug)!;
    const a = architectureFor(record)!;
    assert.equal(a.cohort, "chemistry", slug);
    assert.equal(a.molecular.count, count, slug);
    assert.equal(a.molecular.weight, mass, slug);
    assert.deepEqual(a.tracks[0].residues, tokens, slug);
    assert.equal(structuralEvidenceFor(record), structuralEvidence[slug]);
    assert.equal(a.features.filter(f => f.kind === "ring" && f.closure === "backbone").length, slug === "pasireotide" ? 1 : 0);
    for (const patch of [{ checkedOn: undefined }, { locator: undefined }, { sequence: "Gly" }]) {
      assert.equal(architectureFor({ ...record, claims: record.claims.map(c => c.id === a.sequenceClaimId ? { ...c, ...patch } : c) }), undefined, slug);
    }
    assert.equal(architectureFor({ ...record, claims: record.claims.map(c => c.id === a.massClaimId ? { ...c, url: "https://example.com" } : c) }), undefined, slug);
  }
  const compare = (a: string, b: string) => comparativeArchitecture(getCompound(a)!, getCompound(b)!);
  assert.equal(compare("cetrorelix", "ganirelix")?.alignment?.counts.different, 2);
  assert.equal(compare("goserelin", "nafarelin")?.alignment?.method, "global");
  assert.equal(compare("goserelin", "ganirelix")?.alignment, undefined);
  assert.ok(compare("octreotide", "pasireotide"));
  assert.equal(compare("octreotide", "pasireotide")?.alignment, undefined);
});

test("atlas discovery derives topology and provenance only from filed architecture", () => {
  const entries = molecularAtlas().map(({ index }) => index);
  const get = (slug: string) => entries.find(entry => entry.slug === slug)!;
  const search = (filters: Partial<typeof emptyAtlasFilters>) =>
    filterAtlas(entries, { ...emptyAtlasFilters, ...filters }).map(entry => entry.slug).sort();
  assert.deepEqual(search({ topology: "head_to_tail" }), ["pasireotide"]);
  assert.deepEqual(search({ topology: "side_chain" }), ["bremelanotide", "melanotan-ii"]);
  assert.deepEqual(search({ topology: "inter_disulfide" }), ["becaplermin", "dulaglutide", "insulin", "relaxin-1"]);
  assert.deepEqual(get("insulin").topologies, ["intra_disulfide", "inter_disulfide"]);
  assert.deepEqual(get("goserelin").topologies, ["unannotated"]);
  assert.deepEqual(get("insulin-lispro").topologies, ["unannotated"]);
  assert.equal(search({ provenance: "versioned" }).length, 8);
  assert.equal(search({ provenance: "dated" }).length, 7);
  assert.equal(search({ provenance: "reference" }).length, 0);
  assert.deepEqual(search({ provenance: "registry" }), ["abaloparatide","adiponectin","afamelanotide","albumin","amh","angiotensinogen","aod-9604","apoa1","apoe","bdnf","becaplermin","bpc-157","bremelanotide","cagrilintide","calcitonin","cardiac-troponin-i","cardiac-troponin-t","catalase","cjc-1295","darbepoetin","desmopressin","dsip","dulaglutide","egf","epitalon","epo","etelcalcetide","exenatide","ferritin-heavy","ferritin-light","fgf1","fgf2","fgf21","fgf23","filgrastim","follistatin","ghk-cu","ghrp-2","ghrp-6","glucagon","gm-csf","hemoglobin-alpha","hemoglobin-beta","hexarelin","hgh","hgh-fragment-176-191","humanin","igf-1","igf-1-des","igf-1-lr3","igfbp-1","igfbp-3","il-3","insulin","insulin-aspart","interferon-alfa","interferon-beta","ipamorelin","kisspeptin-10","kit-ligand","lactoferrin","leptin","linaclotide","liraglutide","lixisenatide","ll-37","mazdutide","melanotan-ii","mitochondrial-ferritin","mots-c","myoglobin","neuroglobin","ngf","nt-3","nt-4","oxytocin","palifermin","parathyroid-hormone","pasireotide","pegfilgrastim","plecanatide","plgf","prolactin","relaxin-1","renin","resistin","retatrutide","selank","semaglutide","semax","sermorelin","setmelanotide","shbg","shlp2","sod1","sod2","sod3","survodutide","tb-500","tbg","teduglutide","teriparatide","tesamorelin","thrombopoietin","thymosin-alpha-1","tirzepatide","transferrin","transthyretin","vegf-b","vitamin-d-binding-protein"]);
  assert.deepEqual(search({ topology: "head_to_tail", provenance: "versioned" }), []);
  assert.deepEqual(search({ topology: "head_to_tail", provenance: "registry", motif: "F Hyp(AEC)" }), ["pasireotide"]);
  assert.deepEqual(search({ motif: "D-2-Nal L" }), ["nafarelin"]);
  assert.deepEqual(search({ motif: "C Y I" }), ["oxytocin"]);
  assert.deepEqual(search({ motif: "P AzaGly" }), ["goserelin"]);
  assert.deepEqual(motifMatches(get("pasireotide"), "f hyp(aec)"), [{ track: "Sequence", start: 6, end: 1, wraps: true }]);
  assert.deepEqual(motifMatches(get("nafarelin"), "D-2-Nal L"), [{ track: "Sequence", start: 6, end: 7, wraps: false }]);
  assert.equal(motifMatches(get("pasireotide"), "Hyp").length, 0);
  assert.equal(motifMatches(get("pasireotide"), "F Hyp(AEC) Phg D-Trp K Tyr(Bn) F").length, 0);
  assert.equal(motifMatches(get("pasireotide"), "").length, 0);
  assert.equal(motifMatches(get("pasireotide"), "A".repeat(257)).length, 0);
  const tracks = [{ name: "Chain A", residues: ["A", "C"] }, { name: "Chain B", residues: ["G", "T"] }];
  assert.deepEqual(motifMatches({ tracks, topologies: ["inter_disulfide"] }, "C G"), []);
  assert.deepEqual(motifMatches({ tracks: [tracks[0]], topologies: ["side_chain"] }, "C A"), []);
  assert.deepEqual(motifMatches({ tracks: [tracks[0]], topologies: ["intra_disulfide"] }, "C A"), []);
  assert.deepEqual(motifMatches({ tracks: [tracks[0]], topologies: ["head_to_tail"] }, "C A"), [{ track: "Chain A", start: 2, end: 1, wraps: true }]);
});

test("atlas relationships are reciprocal links only to previously indexed comparisons", () => {
  const relationships = atlasRelatedComparisons();
  const pairs = atlasComparisonPairs();
  assert.equal([...relationships.values()].flat().length, pairs.length * 2);
  assert.equal(relationships.size, 99);
  for (const { first, second, slugs } of pairs) {
    const a = relationships.get(first.slug)!.find(link => link.pair === slugs)!;
    const b = relationships.get(second.slug)!.find(link => link.pair === slugs)!;
    assert.equal(a.slug, second.slug);
    assert.equal(b.slug, first.slug);
    assert.equal(a.aligned, !!comparativeArchitecture(first, second)!.alignment);
    assert.equal(a.aligned, b.aligned);
  }
  assert.ok(relationships.get("pasireotide")!.every(link => !link.aligned));
  assert.equal(relationships.get("ganirelix")!.find(link => link.slug === "cetrorelix")?.aligned, true);
});

test("structural coverage accounts for the complete catalog without publishing review candidates", () => {
  const report = structuralCoverageReport(compounds);
  assert.deepEqual(report.errors, []);
  assert.equal(report.records, 125);
  assert.equal(report.illustrated, 125);
  assert.equal(report.unillustrated, 0);
  assert.equal(new Set(report.rows.map(row => row.slug)).size, 125);
  assert.equal(Object.values(report.lanes).reduce((n, count) => n + count, 0), report.records);
  assert.deepEqual(report.lanes, {
    illustrated: 125, notation_review: 0, peptide_identity_review: 0,
    mapped_protein_review: 0, protein_identity_review: 0, product_form_review: 0,
    scope_review: 0, manual_review: 0,
  });
  assert.deepEqual(report.rows.filter(row => row.lane === "notation_review").map(row => row.slug),
    []);
  assert.deepEqual(report.rows.filter(row => row.lane === "peptide_identity_review").map(row => row.slug),
    []);
  assert.equal(report.families.reduce((n, family) => n + family.records, 0), report.records);
  assert.equal(report.families.reduce((n, family) => n + family.illustrated, 0), report.illustrated);
  assert.equal(report.families.find(family => family.family === "endocrine")?.illustrated, 15);
  const atlas = new Set(molecularAtlas().map(({ record }) => record.slug));
  for (const row of report.rows) {
    assert.equal(atlas.has(row.slug), row.lane === "illustrated", row.slug);
    const claims = citedClaims(getCompound(row.slug)!);
    for (const source of row.sources) {
      const claim = claims.find(claim => claim.id === source.id)!;
      assert.equal(claim.checkedOn, source.checkedOn);
      assert.equal(new URL(claim.locator?.url ?? claim.url!).href, source.url);
    }
  }
  assert.ok(structuralCoverageReport([...compounds, compounds[0]]).errors.some(error => error.includes("Duplicate")));
});

test("coverage research lanes fail closed on missing passages, source scope and product differences", () => {
  const row = (slug: string) => structuralCoverageRow(getCompound(slug)!);
  assert.equal(row("tb-500").lane, "illustrated");
  assert.equal(row("tb-500").exactFiledNotation, true);
  assert.equal(row("humanin").lane, "illustrated");
  assert.equal(row("shlp2").lane, "illustrated");
  assert.equal(row("calcitonin").lane, "illustrated");
  assert.equal(row("dulaglutide").lane, "illustrated");
  assert.equal(row("palifermin").precursorCount, 194);
  assert.equal(row("palifermin").filedCount, 140);
  assert.equal(row("follistatin").lane, "illustrated");
  assert.deepEqual(row("egf").coordinates, [{ claimId: "egf-uniprot", start: 971, end: 1023 }]);
  assert.deepEqual(row("relaxin-1").coordinates, [{ claimId: "relaxin-1-uniprot", start: 23, end: 53 }, { claimId: "relaxin-1-uniprot", start: 163, end: 185 }]);
  assert.equal(row("exenatide").filedCount, 39);
  assert.equal(row("exenatide").exactFiledNotation, true);
  assert.equal(row("exenatide").lane, "illustrated");
  const named = getCompound("selank")!;
  for (const patch of [{ checkedOn: undefined }, { placeholder: true }, { url: "http://example.com" }]) {
    const changed = structuralCoverageRow({ ...named, claims: named.claims.map(claim => claim.tier === "reference" ? { ...claim, ...patch } : claim) });
    assert.equal(changed.exactFiledNotation, false);
    assert.equal(changed.lane, "manual_review");
    assert.equal(changed.sources.length, 0);
  }
  const insulin = getCompound("insulin")!;
  const invalid = { ...insulin, claims: insulin.claims.filter(claim => claim.id !== "insulin-uniprot") };
  assert.notEqual(structuralCoverageRow(invalid).lane, "illustrated");
  assert.ok(structuralCoverageReport(compounds.map(record => record.slug === "insulin" ? invalid : record)).errors.length > 0);
});

test("named peptide architecture requires checked molecule-specific registry notation and matching free-peptide mass", () => {
  const expected = {
    "thymosin-alpha-1": [28, 3108.3, "SDAAVDTSSEITTKDLKEKKEVVEEAEN"],
    "ll-37": [37, 4493, "LLGDFFRKSKEKIGKEFKRIVQRIKDFLRNLVPRTES"],
    "mots-c": [16, 2174.6, "MRWQEMGYIFYPRKLR"],
    selank: [7, 751.9, "TKPRPGP"],
    semax: [7, 813.9, "MEHFPGP"],
    epitalon: [4, 390.35, "AEDG"],
    dsip: [9, 848.8, "WAGGDASGE"],
  };
  assert.deepEqual(Object.keys(architectureNamed).sort(), Object.keys(expected).sort());
  for (const [slug, [count, mass, tokens]] of Object.entries(expected)) {
    const record = getCompound(slug)!;
    const a = architectureFor(record)!;
    assert.equal(a.cohort, "named", slug);
    assert.equal(a.molecular.count, count, slug);
    assert.equal(a.molecular.weight, mass, slug);
    assert.equal(a.tracks[0].residues.join(""), tokens, slug);
    assert.equal(a.sequenceClaim.id, slug + "-backbone");
    assert.equal(a.sequenceClaim.checkedOn, "2026-12-28");
    assert.equal(a.provenance?.revision, "registry");
    assert.equal(a.features.filter(f => f.kind === "ring" || f.kind === "bond").length, 0, slug);
    assert.equal(a.molecular.notation?.endsWith("-OH"), true, slug);
    for (const patch of [{ checkedOn: undefined }, { locator: undefined }, { sequence: "Gly" }, { url: "https://example.com" }]) {
      assert.equal(architectureFor({ ...record, claims: record.claims.map(c => c.id === a.sequenceClaimId ? { ...c, ...patch } : c) }), undefined, slug);
    }
    assert.equal(architectureFor({ ...record, claims: record.claims.filter(c => c.id !== a.sequenceClaimId) }), undefined, slug);
    assert.equal(architectureFor({ ...record, claims: record.claims.map(c => c.id === a.massClaimId ? { ...c, url: "https://example.com" } : c) }), undefined, slug);
  }
  const thymosin = architectureFor(getCompound("thymosin-alpha-1")!)!;
  assert.equal(thymosin.molecular.notation?.startsWith("Ac-Ser"), true);
  assert.equal(thymosin.sequenceClaim.url, "https://pubchem.ncbi.nlm.nih.gov/compound/146680110");
  assert.equal(thymosin.massClaim?.url, "https://pubchem.ncbi.nlm.nih.gov/compound/16130571");
  assert.ok(thymosin.features.some(f => f.kind === "marker" && f.at[1] === 1 && f.residue === "S"));
  const ll37 = architectureFor(getCompound("ll-37")!)!;
  assert.equal(ll37.sequenceClaim.url, "https://pubchem.ncbi.nlm.nih.gov/compound/134611881");
  assert.equal(ll37.massClaim?.url, "https://pubchem.ncbi.nlm.nih.gov/compound/16198951");
  const comparison = comparativeArchitecture(getCompound("selank")!, getCompound("semax")!)!;
  assert.ok(comparison);
  assert.equal(comparison.alignment, undefined);
  const atlas = molecularAtlas().map(({ index }) => index);
  assert.deepEqual(filterAtlas(atlas, { ...emptyAtlasFilters, family: "Filed by name", motif: "P G P" }).map(entry => entry.slug).sort(), ["selank", "semax"]);
  for (const slug of ["adiponectin", "resistin"]) assert.ok(architectureFor(getCompound(slug)!));
});


test("therapeutic peptides preserve exact backbone, form, provenance and attachment scope", () => {
  const expected = {
    abaloparatide: [34, 3961, "A V S E H Q L L H D K G K S I Q D L R R R E L L E K L L Aib K L H T A"],
    cosyntropin: [24, 2934, "S Y S M E H F R W G K P V G K K R R P V K V Y P"],
    desmopressin: [9, 1069.2, "deamino-Cys Y F Q N C P D-Arg G"],
    etelcalcetide: [7, 1048.3, "D-Cys D-Ala D-Arg D-Arg D-Arg D-Ala D-Arg"],
    exenatide: [39, 4187, "H G E G T F T S D L S K Q M E E E A V R L F I E W L K N G G P S S G A P P P S"],
    glucagon: [29, 3482.7, "H S Q G T F T S D Y S K Y L D S R R A Q D F V Q W L M N T"],
    linaclotide: [14, 1526.8, "C C E Y C C N P A C T G C Y"],
    lixisenatide: [44, 4858, "H G E G T F T S D L S K Q M E E E A V R L F I E W L K N G G P S S G A P P S K K K K K K"],
    plecanatide: [16, 1681.9, "N D E C E L C V N V A C T G C L"],
    teduglutide: [33, 3752.1, "H G D G S F S D E M N T I L D N L A A R D F I N W L I Q T K I T D"],
    teriparatide: [34, 4118, "S V S E I Q L M H N L G K H L N S M E R V E W L R K K L Q D V H N F"],
  };
  assert.deepEqual(Object.keys(architectureTherapeutic).sort(), Object.keys(expected).sort());
  for (const [slug, [count, mass, tokens]] of Object.entries(expected)) {
    const record = getCompound(slug)!;
    const a = architectureFor(record)!;
    assert.equal(a.cohort, "therapeutic");
    assert.equal(a.molecular.count, count);
    assert.equal(a.molecular.weight, mass);
    assert.equal(a.tracks[0].residues.join(" "), tokens);
    assert.equal(a.sequenceClaim.checkedOn, "2026-12-28");
    for (const patch of [{ checkedOn: undefined }, { locator: undefined }, { sequence: "Gly" }]) {
      assert.equal(architectureFor({ ...record, claims: record.claims.map(c => c.id === a.sequenceClaimId ? { ...c, ...patch } : c) }), undefined, slug);
    }
    assert.equal(architectureFor({ ...record, claims: record.claims.map(c => c.id === a.massClaimId ? { ...c, url: "https://example.com" } : c) }), undefined, slug);
  }
  const a = (slug:string) => architectureFor(getCompound(slug)!)!;
  assert.equal(a("cosyntropin").provenance?.revision, "dated");
  assert.equal(a("etelcalcetide").tracks.length, 1);
  assert.ok(a("etelcalcetide").molecular.notation?.endsWith(".H-Cys-OH"));
  assert.equal(a("etelcalcetide").features.filter(f => f.kind === "conjugate").length, 1);
  for (const [slug, count] of [["desmopressin", 1], ["linaclotide", 3], ["plecanatide", 2]] as const) {
    assert.equal(a(slug).features.filter(f => f.kind === "bond").length, count);
  }
  const entries = molecularAtlas().map(({ index }) => index);
  const etel = entries.find(e => e.slug === "etelcalcetide")!;
  assert.deepEqual(etel.topologies, ["external_disulfide"]);
  assert.deepEqual(motifMatches(etel, "D-Arg C"), []);
  assert.equal(motifMatches(etel, "D-Cys D-Ala").length, 1);
  assert.deepEqual(filterAtlas(entries, {...emptyAtlasFilters, topology:"external_disulfide"}).map(e => e.slug), ["etelcalcetide"]);
  const pair = comparativeArchitecture(getCompound("exenatide")!, getCompound("lixisenatide")!)!;
  assert.deepEqual(pair.alignment?.counts, { match: 37, different: 2, first_only: 0, second_only: 5 });
});


test("mature protein architecture preserves canonical mapped chain boundaries without asserting mass", () => {
  const expected = {
    "egf": { start: 971, end: 1023, precursor: 1207, sequence: "NSDSECPLSHDGYCLHDGVCMYIEALDKYACNCVVGYIGERCQYRDLKWWELR", bonds: [[6,20],[14,31],[33,42]] },
    "leptin": { start: 22, end: 167, precursor: 167, sequence: "VPIQKVQDDTKTLIKTIVTRINDISHTQSVSSKQKVTGLDFIPGLHPILTLSKMDQTLAVYQQILTSMPSRNVIQISNDLENLRDLLHVLAFSKSCHLPWASGLETLDSLGGVLEASGYSTEVVALSRLQGSLQDMLWQLDLSPGC", bonds: [[96,146]] },
    "parathyroid-hormone": { start: 32, end: 115, precursor: 115, sequence: "SVSEIQLMHNLGKHLNSMERVEWLRKKLQDVHNFVALGAPLAPRDAGSQRPRKKEDNVLVESHEKSLGEADKADVNVLTKAKSQ", bonds: [] },
    "fgf21": { start: 29, end: 209, precursor: 209, sequence: "HPIPDSSPLLQFGGQVRQRYLYTDDAQQTEAHLEIREDGTVGGAADQSPESLLQLKALKPGVIQILGVKTSRFLCQRPDGALYGSLHFDPEACSFRELLLEDGYNVYQSEAHGLPLHLPGNKSPHRDPAPRGPARFLPLPGLPPALPEPPGILAPQPPDVGSSDPLSMVGPSQGRSPSYAS", bonds: [] },
    "prolactin": { start: 29, end: 227, precursor: 227, sequence: "LPICPGGAARCQVTLRDLFDRAVVLSHYIHNLSSEMFSEFDKRYTHGRGFITKAINSCHTSSLATPEDKEQAQQMNQKDFLSLIVSILRSWNEPLYHLVTEVRGMQEAPEAILSKAVEIEEQTKRLLEGMELIVSQVHPETKENEIYPVWSGLPSLQMADEESRLSAYYNLLHCLRRDSHKIDNYLKLLKCRIIHNNNC", bonds: [[4,11],[58,174],[191,199]] },
  };
  assert.deepEqual(Object.keys(architectureMature).sort(), Object.keys(expected).sort());
  for (const [slug, row] of Object.entries(expected)) {
    const record = getCompound(slug)!;
    const a = architectureFor(record)!;
    assert.equal(a.cohort, "mature");
    assert.equal(a.molecular.count, row.end - row.start + 1);
    assert.equal(a.molecular.precursorCount, row.precursor);
    assert.equal(a.molecular.weight, undefined);
    assert.equal(a.molecular.weightSource, undefined);
    assert.equal(a.massClaim, undefined);
    assert.equal(a.tracks[0].residues.join(""), row.sequence);
    assert.equal(a.provenance?.basis.kind, "mature_chain");
    assert.deepEqual(a.features.flatMap(f => f.kind === "bond" ? [[f.from[1], f.to[1]]] : []), row.bonds);
    for (const patch of [{ checkedOn: undefined }, { locator: undefined }, { sequence: "Gly" }, { url: "https://example.com" }]) {
      assert.equal(architectureFor({...record, claims: record.claims.map(c => c.id === a.sequenceClaimId ? {...c, ...patch} : c)}), undefined);
    }
    assert.equal(architectureFor({...record, claims: record.claims.filter(c => c.id !== slug + "-uniprot")}), undefined);
    assert.equal(architectureFor({...record, claims: record.claims.map(c => c.id === slug + "-uniprot" ? {...c, text: "No mapped positions"} : c)}), undefined);
  }
  const lep = getCompound("leptin")!;
  assert.equal(architectureFor({...lep, claims: lep.claims.filter(c => c.id !== "leptin-mature-disulfide")}), undefined);
  const pth = comparativeArchitecture(getCompound("parathyroid-hormone")!, getCompound("teriparatide")!)!;
  assert.equal(pth.alignment?.method, "pth_window");
  assert.deepEqual(pth.alignment?.counts, {match:34, different:0, first_only:50, second_only:0});
  assert.equal(pth.alignment?.columns[34].first?.position, 35);
  assert.equal(pth.alignment?.columns[34].second, undefined);
});


test("neurotrophic architecture files distinct mature-chain processing and disulfide evidence", () => {
  const expected = {
    "bdnf": { start: 129, end: 247, precursor: 247, sequence: "HSDPARRGELSVCDSISEWVTAADKKTAVDMSGGTVTVLEKVPVSKGQLKQYFYETKCNPMGYTKEGCRGIDKRHWNSQCRTTQSYVRALTMDSKKRIGWRFIRIDTSCVCTLTIKRGR", bonds: [[13,80],[58,109],[68,111]] },
    "ngf": { start: 122, end: 241, precursor: 241, sequence: "SSSHPIFHRGEFSVCDSVSVWVGDKTTATDIKGKEVMVLGEVNINNSVFKQYFFETKCRDPNPVDSGCRGIDSKHWNSYCTTTHTFVKALTMDGKQAAWRFIRIDTACVCVLSRKAVRRA", bonds: [[15,80],[58,108],[68,110]] },
    "nt-3": { start: 139, end: 257, precursor: 257, sequence: "YAEHKSHRGEYSVCDSESLWVTDKSSAIDIRGHQVTVLGEIKTGNSPVKQYFYETRCKEARPVKNGCRGIDDKHWNSQCKTSQTYVRALTSENNKLVGWRWIRIDTSCVCALSRKIGRT", bonds: [[14,79],[57,108],[67,110]] },
    "nt-4": { start: 81, end: 210, precursor: 210, sequence: "GVSETAPASRRGELAVCDAVSGWVTDRRTAVDLRGREVEVLGEVPAAGGSPLRQYFFETRCKADNAEEGGPGAGGGGCRGVDRRHWVSECKAKQSYVRALTADAQGRVGWRWIRIDTACVCTLLSRTGRA", bonds: [[17,90],[61,119],[78,121]] },
  };
  assert.deepEqual(Object.keys(architectureNeurotrophic).sort(), Object.keys(expected).sort());
  for (const [slug, row] of Object.entries(expected)) {
    const record = getCompound(slug)!;
    const a = architectureFor(record)!;
    assert.equal(a.cohort, "neurotrophic");
    assert.equal(a.molecular.count, row.end - row.start + 1);
    assert.equal(a.molecular.precursorCount, row.precursor);
    assert.equal(a.molecular.weight, undefined);
    assert.equal(a.massClaim, undefined);
    assert.equal(a.tracks.length, 1);
    assert.equal(a.tracks[0].residues.join(""), row.sequence);
    assert.deepEqual(a.features.flatMap(f => f.kind === "bond" ? [[f.from[1], f.to[1]]] : []), row.bonds);
    for (const patch of [{ checkedOn: undefined }, { locator: undefined }, { sequence: "Gly" }, { url: "https://example.com" }]) {
      assert.equal(architectureFor({...record, claims: record.claims.map(c => c.id === a.sequenceClaimId ? {...c, ...patch} : c)}), undefined);
    }
    assert.equal(architectureFor({...record, claims: record.claims.filter(c => c.id !== slug + "-uniprot")}), undefined);
  }
  const nt3 = getCompound("nt-3")!;
  for (const id of ["nt-3-mature-disulfide", "nt-3-assembly"]) {
    assert.equal(architectureFor({...nt3, claims: nt3.claims.filter(c => c.id !== id)}), undefined);
  }
  const nt4 = getCompound("nt-4")!;
  assert.equal(architectureFor({...nt4, claims: nt4.claims.filter(c => c.id !== "nt-4-assembly")}), undefined);
  const pairs = reviewedComparisonPairs().filter(({first, second}) => Object.hasOwn(architectureNeurotrophic, first.slug) && Object.hasOwn(architectureNeurotrophic, second.slug));
  assert.equal(pairs.length, 6);
  for (const {first, second} of pairs) {
    const a = comparativeArchitecture(first, second)!;
    assert.equal(a.alignment?.method, "neurotrophin_cystines");
    const cystines = a.alignment!.columns.filter(c => c.first?.token === "C" || c.second?.token === "C");
    assert.equal(cystines.length, 6);
    assert.ok(cystines.every(c => c.kind === "match" && c.first?.token === "C" && c.second?.token === "C"));
  }
  const bdnfNt4 = comparativeArchitecture(getCompound("bdnf")!, nt4)!;
  assert.ok(bdnfNt4.alignment?.columns.some(c => c.first?.position === 58 && c.second?.position === 61 && c.kind === "match"));
});


test("FGF architecture keeps selected chains and intact FGF23 processing distinct", () => {
  const expected = {
    fgf1: [140,155], fgf2: [146,288], fgf23: [227,251],
  };
  assert.deepEqual(Object.keys(architectureFgf).sort(), Object.keys(expected).sort());
  for (const [slug, [count, precursor]] of Object.entries(expected)) {
    const record = getCompound(slug)!;
    const a = architectureFor(record)!;
    assert.equal(a.cohort, "fgf");
    assert.equal(a.molecular.count, count);
    assert.equal(a.molecular.precursorCount, precursor);
    assert.equal(a.molecular.weight, undefined);
    assert.equal(a.massClaim, undefined);
    assert.equal(a.tracks.length, 1);
    assert.equal(a.tracks[0].residues.length, count);
    assert.equal(a.provenance?.basis.kind, "mature_chain");
    assert.equal(architectureFor({...record, claims: record.claims.filter(c => c.id !== slug + "-uniprot")}), undefined);
    assert.equal(architectureFor({...record, claims: record.claims.map(c => c.id === a.sequenceClaimId ? {...c, sequence: "Gly"} : c)}), undefined);
  }
  const fgf23 = architectureFor(getCompound("fgf23")!)!;
  const seq = fgf23.tracks[0].residues;
  assert.deepEqual([seq[70],seq[88],seq[146],seq[153],seq[154],seq[155]], ["C","C","T","T","R","S"]);
  assert.deepEqual(fgf23.features.flatMap(f => f.kind === "bond" ? [[f.from[1], f.to[1]]] : []), [[71,89]]);
  assert.ok(fgf23.features.some(f => f.kind === "marker" && f.at[1] === 155 && f.residue === "R"));
  assert.equal(seq.slice(0,155).length, 155);
  assert.equal(seq.slice(155).length, 72);
  const pair = comparativeArchitecture(getCompound("fgf1")!, getCompound("fgf2")!)!;
  assert.equal(pair.alignment?.method, "global");
  assert.deepEqual(pair.alignment?.counts, {match:77,different:60,first_only:3,second_only:9});
  assert.equal(comparativeArchitecture(getCompound("fgf21")!, getCompound("fgf23")!)?.alignment, undefined);
});


test("IGFBP architecture distinguishes rule-based annotations from experimental links", () => {
  for (const [slug, count, precursor] of [["igfbp-1",234,259],["igfbp-3",264,291]] as const) {
    const record = getCompound(slug)!;
    const a = architectureFor(record)!;
    assert.equal(a.cohort, "igfbp");
    assert.equal(a.tracks.length, 1);
    assert.equal(a.molecular.count, count);
    assert.equal(a.molecular.precursorCount, precursor);
    assert.equal(a.molecular.weight, undefined);
    const bonds = a.features.filter(f => f.kind === "bond");
    assert.equal(bonds.length, 9);
    assert.equal(bonds.filter(f=>f.label.startsWith("Rule-based")).length, slug === "igfbp-1" ? 6 : 0);
    assert.equal(architectureFor({...record, claims: record.claims.filter(c=>c.id !== slug+"-uniprot")}), undefined);
  }
  const a = architectureFor(getCompound("igfbp-1")!)!;
  assert.equal(a.tracks[0].residues.slice(220,223).join(""), "RGD");
  const b = architectureFor(getCompound("igfbp-3")!)!;
  assert.deepEqual([b.tracks[0].residues[88],b.tracks[0].residues[108],b.tracks[0].residues[171]], ["N","N","N"]);
  const pair = comparativeArchitecture(getCompound("igfbp-1")!, getCompound("igfbp-3")!)!;
  assert.equal(pair.alignment?.method, "global");
  assert.deepEqual(pair.alignment?.counts, {match:90,different:140,first_only:4,second_only:34});
});


test("globin architecture maps oxygen and heme sites without inferring cofactor mass or assembly", () => {
  const expected = {
    "hemoglobin-alpha": [141,142,58,87],
    "hemoglobin-beta": [146,147,63,92],
    myoglobin: [153,154,64,93],
    neuroglobin: [151,151,64,96],
  };
  for (const [slug, [count, precursor, distal, proximal]] of Object.entries(expected)) {
    const record = getCompound(slug)!;
    const a = architectureFor(record)!;
    assert.equal(a.cohort, "globin");
    assert.equal(a.molecular.count, count);
    assert.equal(a.molecular.precursorCount, precursor);
    assert.equal(a.molecular.weight, undefined);
    assert.equal(a.tracks.length,1);
    assert.deepEqual(a.features.flatMap(f=>f.kind==="marker" ? [f.at[1]] : []), [distal,proximal]);
    assert.equal(a.tracks[0].residues[distal-1],"H");
    assert.equal(a.tracks[0].residues[proximal-1],"H");
    assert.deepEqual(a.features.flatMap(f=>f.kind==="bond" ? [[f.from[1],f.to[1]]] : []), slug==="neuroglobin" ? [[46,55]] : []);
    assert.equal(architectureFor({...record,claims:record.claims.filter(c=>c.id!==slug+"-uniprot")}),undefined);
  }
  const pairs = reviewedComparisonPairs().filter(({first,second})=>Object.hasOwn(architectureGlobin,first.slug)&&Object.hasOwn(architectureGlobin,second.slug));
  assert.equal(pairs.length,6);
  for (const {first,second} of pairs) assert.equal(comparativeArchitecture(first,second)?.alignment?.method,"global");
  assert.deepEqual(comparativeArchitecture(getCompound("hemoglobin-alpha")!,getCompound("hemoglobin-beta")!)?.alignment?.counts, {match:64,different:75,first_only:2,second_only:7});
});


test("offline architecture review accounts for every unillustrated record without publishing it", () => {
  const manifest = JSON.parse(readArchitectureReview(new URL("../../docs/architecture-review/remaining.json", import.meta.url), "utf8")) as {published:number;catalog:number;records:{slug:string;publicArchitecture:boolean;blocker:string;source:string;chains?:{sequence:string;start?:number;end?:number}[]}[]};
  const missing = compounds.filter(c=>!architectureFor(c)).map(c=>c.slug).sort();
  assert.deepEqual(manifest.records.map(r=>r.slug).sort(), missing);
  assert.equal(manifest.catalog,compounds.length);
  assert.equal(manifest.published,compounds.length-missing.length);
  for (const r of manifest.records) {
    assert.equal(r.publicArchitecture,false);
    assert.ok(r.blocker && r.source);
    for(const c of r.chains ?? []) {
      assert.match(c.sequence,/^[ACDEFGHIKLMNPQRSTVWY]+$/);
      if(c.start!==undefined && c.end!==undefined) assert.equal(c.sequence.length,c.end-c.start+1);
    }
  }
});


test("ferritin and antioxidant architecture maps specific reference chains and experimentally supported features",()=>{
  const expected={"ferritin-heavy":[183,183],"ferritin-light":[174,175],catalase:[526,527],sod1:[153,154],sod2:[198,222],sod3:[222,240]};
  for(const [slug,[count,precursor]] of Object.entries(expected)){
    const record=getCompound(slug)!;const a=architectureFor(record)!;
    assert.equal(a.cohort,"redox");assert.equal(a.molecular.count,count);assert.equal(a.molecular.precursorCount,precursor);
    assert.equal(a.molecular.weight,undefined);assert.equal(a.tracks.length,1);
    for(const f of a.features) if(f.kind==="marker")assert.equal(a.tracks[0].residues[f.at[1]-1],f.residue);
    assert.equal(architectureFor({...record,claims:record.claims.filter(c=>c.id!==slug+"-uniprot")}),undefined);
  }
  for(const [slug,expectedBonds] of [["sod1",[[57,146]]],["sod3",[[45,190],[107,189]]]] as const){
    assert.deepEqual(architectureFor(getCompound(slug)!)!.features.flatMap(f=>f.kind==="bond"?[[f.from[1],f.to[1]]]:[]),expectedBonds);
  }
  const mn=architectureFor(getCompound("sod2")!)!;
  assert.deepEqual(mn.features.flatMap(f=>f.kind==="marker"?[[f.at[1],f.residue]]:[]),[[26,"H"],[74,"H"],[159,"D"],[163,"H"]]);
  assert.equal(architectureFor({...getCompound("sod2")!,claims:getCompound("sod2")!.claims.filter(c=>c.id!=="sod2-manganese-sites")}),undefined);
  assert.equal(comparativeArchitecture(getCompound("ferritin-heavy")!,getCompound("ferritin-light")!)?.alignment?.method,"global");
  assert.equal(comparativeArchitecture(getCompound("sod1")!,getCompound("sod3")!)?.alignment?.method,"global");
  assert.equal(comparativeArchitecture(getCompound("sod2")!,getCompound("sod3")!)?.alignment,undefined);
});
test("vascular research guide separates mechanistic evidence and study timing from clinical recommendations",()=>{
  const guide=guides.find(g=>g.slug==="vascular-signaling-and-melanocortins")!;
  assert.equal(guide.path,"/topics/vascular-signaling-and-melanocortins");
  assert.ok(guide.reading.includes("L-citrulline"));
  assert.ok(guide.checks?.some(c=>c.includes("19 men")&&c.includes("did not establish")));
  assert.ok(guide.checks?.some(c=>c.includes("nitrates")&&c.includes("No evidence-supported sequence")));
  assert.ok(guide.sources?.some(s=>s.href.includes("15833522")));
});


test("circulating protein architecture verifies mature chains, carrier-specific links and selective alignment", () => {
  const expected = [["albumin",585,609,17,[[67,"H"],[240,"K"],[247,"H"],[249,"D"]]],["apoa1",243,267,0,[]],["apoe",299,317,0,[[112,"C"],[158,"R"]]],["lactoferrin",691,710,16,[[60,"D"],[92,"Y"],[192,"Y"],[253,"H"],[395,"D"],[435,"Y"],[528,"Y"],[597,"H"]]],["tbg",395,415,0,[[273,"N"],[378,"R"]]],["transferrin",679,698,19,[[63,"D"],[95,"Y"],[188,"Y"],[249,"H"],[392,"D"],[426,"Y"],[517,"Y"],[585,"H"]]],["transthyretin",127,147,0,[[15,"K"],[54,"E"],[117,"S"]]]] as const;
  for (const [slug, count, precursor, links, markers] of expected) {
    const record = getCompound(slug)!;
    const a = architectureFor(record)!;
    assert.equal(a.cohort, "carrier", slug);
    assert.equal(a.molecular.count, count, slug);
    assert.equal(a.molecular.precursorCount, precursor, slug);
    assert.equal(a.molecular.weight, undefined, slug);
    assert.equal(a.tracks.length, 1, slug);
    const bonds = a.features.filter(f => f.kind === "bond");
    assert.equal(bonds.length, links, slug);
    for (const f of bonds) {
      assert.equal(a.tracks[0].residues[f.from[1] - 1], "C");
      assert.equal(a.tracks[0].residues[f.to[1] - 1], "C");
    }
    assert.deepEqual(a.features.flatMap(f => f.kind === "marker" ? [[f.at[1], f.residue]] : []), markers, slug);
    assert.equal(architectureFor({...record, claims: record.claims.filter(c=>c.id !== slug+"-uniprot")}), undefined, slug);
    assert.equal(architectureFor({...record, claims: record.claims.filter(c=>c.id !== a.sequenceClaimId)}), undefined, slug);
  }
  assert.equal(comparativeArchitecture(getCompound("lactoferrin")!, getCompound("transferrin")!)?.alignment?.method, "global");
  for (const [first, second] of [["apoa1", "apoe"], ["tbg", "transthyretin"]]) {
    const comparison = comparativeArchitecture(getCompound(first)!, getCompound(second)!);
    assert.ok(comparison);
    assert.equal(comparison.alignment, undefined);
  }
  for (const slug of ["shbg", "vitamin-d-binding-protein"]) assert.ok(architectureFor(getCompound(slug)!));
});


test("hematopoietic cytokines preserve mature form, disulfides and source scope", () => {
  const expected = [["gm-csf",127,144,[[54,96],[88,121]]],["il-3",133,152,[[16,84]]],["kit-ligand",248,273,[[4,89],[43,138]]],["thrombopoietin",332,353,[[7,151],[29,85]]]] as const;
  for (const [slug, count, precursor, bonds] of expected) {
    const record = getCompound(slug)!;
    const a = architectureFor(record)!;
    assert.equal(a.cohort, "hematopoietic", slug);
    assert.equal(a.molecular.count, count, slug);
    assert.equal(a.molecular.precursorCount, precursor, slug);
    assert.equal(a.molecular.weight, undefined, slug);
    assert.equal(a.tracks.length, 1, slug);
    const links = a.features.flatMap(f => f.kind === "bond" ? [[f.from[1], f.to[1]]] : []);
    assert.deepEqual(links, bonds, slug);
    for (const [first, second] of bonds) {
      assert.equal(a.tracks[0].residues[first - 1], "C");
      assert.equal(a.tracks[0].residues[second - 1], "C");
    }
    assert.equal(architectureFor({...record, claims: record.claims.filter(c => c.id !== slug + "-uniprot")}), undefined, slug);
    assert.equal(architectureFor({...record, claims: record.claims.filter(c => c.id !== a.sequenceClaimId)}), undefined, slug);
  }
  const il3 = getCompound("il-3")!;
  assert.match(architectureFor(il3)!.sequenceClaim.url!, /precision\.fda\.gov\/ginas\/app\/ui\/substances\//);
  assert.equal(architectureFor({...il3, claims: il3.claims.filter(c=>c.id!=="il-3-precursor-registry")}), undefined);
  const kit = architectureFor(getCompound("kit-ligand")!)!;
  assert.ok(kit.features.some(f=>f.kind==="note" && f.label.includes("Soluble chain: mature positions 1–165")));
  assert.ok(kit.features.some(f=>f.kind==="note" && f.label.includes("transmembrane 190–212")));
  const pairs = reviewedComparisonPairs().filter(({first,second}) => expected.some(([slug])=>slug===first.slug) && expected.some(([slug])=>slug===second.slug));
  assert.equal(pairs.length, 6);
  for (const {first,second} of pairs) {
    const a = comparativeArchitecture(first,second);
    assert.ok(a);
    assert.equal(a.alignment, undefined);
  }
  assert.equal(atlasComparisonPairs().filter(({first,second})=>expected.some(([slug])=>slug===first.slug||slug===second.slug)).length,0);
});


test("cardiac troponin architectures separate direct and similarity-based sites", () => {
  const expected = [["cardiac-troponin-i",209,210,[[1,"A"],[22,"S"],[23,"S"],[79,"C"],[96,"C"]]],["cardiac-troponin-t",297,298,[[1,"S"],[203,"T"],[207,"S"],[212,"T"],[293,"T"]]]] as const;
  for (const [slug, count, precursor, sites] of expected) {
    const record = getCompound(slug)!;
    const a = architectureFor(record)!;
    assert.equal(a.cohort, "cardiac", slug);
    assert.equal(a.molecular.count, count, slug);
    assert.equal(a.molecular.precursorCount, precursor, slug);
    assert.equal(a.molecular.weight, undefined, slug);
    assert.equal(a.tracks.length, 1, slug);
    assert.deepEqual(a.features.flatMap(f=>f.kind==="marker"?[[f.at[1],f.residue]]:[]), sites, slug);
    assert.ok(a.features.every(f=>f.kind!=="bond"), slug);
    const markers = a.features.filter(f=>f.kind==="marker");
    if (slug==="cardiac-troponin-t") assert.ok(markers.every(f=>f.label.includes("by similarity")));
    else assert.equal(markers.filter(f=>f.label.includes("experimental")).length,3);
    assert.equal(architectureFor({...record, claims: record.claims.filter(c=>c.id!==slug+"-uniprot")}),undefined,slug);
    assert.equal(architectureFor({...record, claims: record.claims.filter(c=>c.id!==a.sequenceClaimId)}),undefined,slug);
  }
  const comparison=comparativeArchitecture(getCompound("cardiac-troponin-i")!,getCompound("cardiac-troponin-t")!);
  assert.ok(comparison);
  assert.equal(comparison.alignment,undefined);
  assert.ok(atlasComparisonPairs().some(pair=>pair.slugs==="cardiac-troponin-i-vs-cardiac-troponin-t"));
  const guide=guides.find(g=>g.slug==="cardiac-troponin-subunits")!;
  assert.ok(guide.reading.includes("based on similarity"));
  assert.ok(guide.sources?.some(s=>s.href.includes("P19429.txt")));
  assert.ok(guide.sources?.some(s=>s.href.includes("P45379.txt")));
});

test("endocrine regulatory architecture preserves processed chain identity and filed connectivity", () => {
  const expected = [["amh",109,560,[[11,75],[37,106],[41,108]]],["renin",340,406,[[51,58],[217,221],[259,296]]]] as const;
  for (const [slug, count, precursor, bonds] of expected) {
    const record = getCompound(slug)!;
    const a = architectureFor(record)!;
    assert.equal(a.cohort, "regulatory", slug);
    assert.equal(a.molecular.count, count, slug);
    assert.equal(a.molecular.precursorCount, precursor, slug);
    assert.equal(a.molecular.weight, undefined, slug);
    assert.equal(a.tracks.length, 1, slug);
    assert.deepEqual(a.features.flatMap(f=>f.kind==="bond"?[[f.from[1],f.to[1]]]:[]), bonds, slug);
    assert.equal(architectureFor({...record, claims: record.claims.filter(c=>c.id!==slug+"-uniprot")}), undefined, slug);
    assert.equal(architectureFor({...record, claims: record.claims.filter(c=>c.id!==a.sequenceClaimId)}), undefined, slug);
  }
  const amh = architectureFor(getCompound("amh")!)!;
  assert.ok(amh.features.some(f=>f.kind==="marker" && f.at[1]===74 && f.label.includes("interchain")));
  const renin = getCompound("renin")!;
  assert.equal(architectureFor({...renin, claims: renin.claims.filter(c=>c.id!=="renin-precursor-registry")}), undefined);
  assert.deepEqual(architectureFor(renin)!.features.flatMap(f=>f.kind==="marker"?[[f.at[1],f.residue]]:[]), [[5,"N"],[75,"N"]]);
  for (const slug of ["adiponectin", "resistin"]) assert.ok(architectureFor(getCompound(slug)!));
  const includesRegulatory = ({first,second}: ReturnType<typeof reviewedComparisonPairs>[number]) =>
    expected.some(([slug])=>slug===first.slug||slug===second.slug);
  for (const {first,second} of reviewedComparisonPairs().filter(includesRegulatory)) {
    const a = comparativeArchitecture(first,second);
    if (a) assert.equal(a.alignment, undefined);
  }
  assert.deepEqual(atlasComparisonPairs().filter(includesRegulatory).map(p => p.slugs), ["angiotensinogen-vs-renin"]);
});

test("registry-scoped identity architectures preserve species, sequence and defined product scope", () => {
  const expected = [["calcitonin",32,3431.9,1],["tb-500",7,889,0],["humanin",24,undefined,0],["shlp2",26,undefined,0],["filgrastim",175,undefined,2],["follistatin",315,undefined,18]] as const;
  for (const [slug, count, mass, bonds] of expected) {
    const record = getCompound(slug)!;
    const a = architectureFor(record)!;
    assert.equal(a.cohort, "identity", slug);
    assert.equal(a.molecular.count, count, slug);
    assert.equal(a.molecular.weight, mass, slug);
    assert.equal(a.features.filter(f=>f.kind==="bond").length, bonds, slug);
    assert.equal(architectureFor({...record, claims:record.claims.filter(c=>c.id!==a.sequenceClaimId)}), undefined, slug);
  }
  const fst = getCompound("follistatin")!;
  assert.equal(architectureFor({...fst, claims: fst.claims.filter(c=>c.id!=="fst-uniprot")}), undefined);
  assert.equal(architectureFor(fst)!.molecular.precursorCount, 344);
  assert.equal(architectureFor(getCompound("filgrastim")!)!.tracks[0].residues.slice(0,18).join(""), "MTPLGPASSLPQSFLLKC");
  assert.match(architectureFor(getCompound("calcitonin")!)!.molecular.notation!, /Pro-NH2$/);
  assert.match(architectureFor(getCompound("tb-500")!)!.molecular.notation!, /^Ac-Leu-/);
  for (const pair of ["humanin-vs-shlp2", "bpc-157-vs-tb-500", "humanin-vs-mots-c", "mots-c-vs-shlp2", "tb-500-vs-thymosin-alpha-1"]) {
    const p = atlasComparisonPairs().find(p=>p.slugs===pair)!;
    assert.ok(p);
    assert.equal(comparativeArchitecture(p.first,p.second)!.alignment, undefined);
  }
});


test("registry protein assemblies retain exact chain boundaries, covalent links and fail-closed provenance", () => {
  for (const [slug, sizes, bonds] of [["becaplermin",[109,109],8],["dulaglutide",[275,275],6],["epo",[165],2]] as const) {
    const record = getCompound(slug)!;
    const structure = architectureFor(record)!;
    assert.deepEqual(structure.tracks.map(track => track.residues.length),sizes);
    assert.equal(structure.features.filter(feature=>feature.kind === "bond").length,bonds);
    assert.equal(structure.molecular.weight,undefined);
    assert.equal(structure.provenance?.basis.kind,"registry_chains");
    assert.equal(architectureFor({...record,claims:record.claims.filter(claim=>claim.id!==structure.sequenceClaimId)}),undefined);
  }
});


test("the final atlas cohort uses its defined source chain and fails closed without provenance", () => {
  const expected = [["adiponectin",[226],0],["angiotensinogen",[452],1],["mitochondrial-ferritin",[193],0],["plgf",[203],3],["resistin",[90],5],["shbg",[373],2],["vegf-b",[186],3],["vitamin-d-binding-protein",[458],14],["interferon-alfa",[165],2],["interferon-beta",[166],1],["darbepoetin",[165],2],["pegfilgrastim",[175],2],["palifermin",[140],0],["relaxin-1",[23,31],3]] as const;
  for (const [slug, lengths, bonds] of expected) {
    const record = getCompound(slug)!;
    const a = architectureFor(record)!;
    assert.equal(a.cohort, "identity", slug);
    assert.deepEqual(a.tracks.map(t => t.residues.length), [...lengths], slug);
    assert.equal(a.features.filter(f => f.kind === "bond").length, bonds, slug);
    assert.equal(a.molecular.weight, undefined, slug);
    assert.equal(architectureFor({...record, claims: record.claims.filter(c => c.id !== a.sequenceClaimId)}), undefined, slug);
  }
});


test("backbone schematic scales and lanes accommodate every reviewed architecture", () => {
  for (const { record, architecture } of molecularAtlas()) {
    const layout = backboneLayout(architecture);
    assert.equal(layout.rows.length, architecture.tracks.length);
    for (const [chain, track] of architecture.tracks.entries()) {
      const row = layout.rows[chain];
      assert.equal(row.ticks[0], 1, record.slug);
      assert.equal(row.ticks.at(-1), track.residues.length, record.slug);
      assert.ok(row.labelY < row.y && row.y + 21 < layout.height, record.slug);
      if (chain > 0) assert.ok(row.labelY > layout.rows[chain - 1].y + 21, record.slug);
      for (const [i, tick] of row.ticks.entries()) {
        const p = layout.point([chain, tick]);
        assert.ok(p.x >= 24 && p.x <= 276, record.slug);
        if (i && !row.compact) assert.ok(p.x - layout.point([chain, row.ticks[i - 1]]).x >= 30, record.slug);
      }
    }
    architecture.features.forEach((f, index) => {
      if ((f.kind !== "bond" && f.kind !== "ring") || f.from[0] !== f.to[0]) return;
      const row = layout.rows[f.from[0]];
      const top = layout.arcTop(index, f.from[0]);
      assert.ok(top > row.labelY && top < row.y, record.slug);
    });
  }
  const albumin = backboneLayout(architectureFor(getCompound("albumin")!)!);
  assert.deepEqual(albumin.rows[0].ticks, [1, 200, 400, 585]);
  const relaxin = architectureFor(getCompound("relaxin-1")!)!;
  const layout = backboneLayout(relaxin);
  assert.equal(layout.point([0, 10]).x, layout.point([1, 10]).x);
  assert.ok(layout.point([0, 23]).x < layout.point([1, 31]).x);
});


test("molecular identity audit scopes all backbone and precursor references", () => {
  const report = molecularIdentityReport(compounds);
  assert.equal(report.illustrated, 125);
  assert.equal(report.parentPrecursors, 2);
  assert.equal(report.mappedPrecursors, 50);
  assert.equal(report.normalizedNames, 349);
  assert.equal(report.reportedPrecursors, 0);
  assert.deepEqual(report.errors, []);
  for (const [slug, count, precursorCount, label] of [["palifermin", 140, 194, "Parent FGF7 precursor"], ["becaplermin", 218, 241, "Parent PDGF-B precursor"]] as const) {
    const record = getCompound(slug)!;
    const data = molecularData(record);
    assert.equal(data.count, count);
    assert.equal(data.precursorCount, precursorCount);
    assert.equal(data.precursorReference?.kind, "parent_protein");
    assert.equal(data.precursorReference?.label, label);
    assert.equal(data.precursorReference?.claimId, slug + "-uniprot");
    const entry = molecularRecord(record);
    assert.deepEqual(entry.precursorReference, data.precursorReference);
    assert.equal(entry.identityScope?.claimId, slug + "-backbone");
    assert.ok(entry.identityScope?.form);
  }
  const albumin = getCompound("albumin")!;
  assert.equal(molecularData(albumin).precursorReference?.kind, "mapped_precursor");
  const duplicated = { ...albumin, aliases: [...albumin.aliases, "IGF-1"] };
  assert.ok(molecularIdentityReport(compounds.map(c => c.slug === albumin.slug ? duplicated : c)).errors.some(e => e.includes("normalized name also identifies")));
  const withoutParentSource = { ...getCompound("palifermin")!, claims: getCompound("palifermin")!.claims.map(c => c.id === "palifermin-uniprot" ? { ...c, checkedOn: undefined } : c) };
  assert.equal(molecularData(withoutParentSource).precursorReference, undefined);
  assert.ok(molecularIdentityReport(compounds.map(c => c.slug === "palifermin" ? withoutParentSource : c)).errors.some(e => e.includes("precursor count lacks")));
  const atlas = molecularAtlas();
  for (const [query, slug] of [["Parent FGF7 precursor", "palifermin"], ["Parent PDGF-B precursor", "becaplermin"], ["FS315", "follistatin"], ["IFNA2", "interferon-alfa"]]) {
    assert.deepEqual(filterAtlas(atlas.map(a => a.index), { ...emptyAtlasFilters, query }).map(a => a.slug), [slug]);
  }
  for (const { record, architecture } of atlas) {
    const identity = molecularRecord(record).identityScope;
    assert.equal(identity?.form, architecture.provenance?.form);
    assert.equal(identity?.numbering, architecture.numbering);
    assert.equal(identity?.claimId, architecture.sequenceClaimId);
  }
});

import { molecularRelationshipReport } from "./molecular-relationships";

test("molecular relationships resolve only checked, explicit edges", () => {
  const report = molecularRelationshipReport(compounds);
  assert.deepEqual(report.errors, []);
  assert.equal(report.relationships.length, 19);
  const ids = report.relationships.map(edge => edge.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(report.relationships.filter(edge => edge.from.slug === "insulin").length, 6);
  assert.equal(report.relationships.find(edge => edge.id === "hgh--hgh-fragment-176-191")?.kind, "fragment");
  assert.equal(report.relationships.find(edge => edge.id === "hemoglobin-alpha--hemoglobin-beta")?.kind, "assembly");
  assert.ok(!report.relationships.some(edge => [edge.from.slug, edge.to.slug].includes("abaloparatide")));
  for (const edge of report.relationships) {
    for (const slug of [edge.from.slug, edge.to.slug]) assert.ok(edge.sources.some(source => source.slug === slug));
    for (const source of edge.sources) {
      const claim = getCompound(source.slug)?.claims.find(c => c.id === source.claimId);
      assert.equal(claim?.checkedOn, source.checkedOn);
      assert.equal(claim?.tier, "reference");
    }
  }
  const missing = molecularRelationshipReport(compounds.map(record => record.slug === "pegfilgrastim" ? {...record,claims:record.claims.filter(c=>c.id!=="pegfilgrastim-attachment")} : record));
  assert.ok(missing.errors.length);
  assert.ok(!missing.relationships.some(edge => edge.id === "filgrastim--pegfilgrastim"));
  const changed = molecularRelationshipReport(compounds.map(record => record.slug === "ferritin-light" ? {...record,claims:record.claims.map(c=>c.id==="ferritin-light-uniprot"?{...c,text:"Changed source passage."}:c)} : record));
  assert.ok(changed.errors.length);
  assert.ok(!changed.relationships.some(edge => edge.id === "ferritin-heavy--ferritin-light"));
});

import { registryIdentifiers } from "./registry-identifiers";

test("checked registry identifiers provide exact discovery without inferred identity", async () => {
  const atlas = molecularAtlas().map(entry => entry.index);
  const search: SearchEntry[] = await catalogSearch().json();
  const projected = compounds.map(record => registryIdentifiers(record));
  assert.equal(projected.filter(ids => ids.length).length, 122);
  assert.equal(projected.flat().length, 136);
  assert.deepEqual(compounds.filter(record => !registryIdentifiers(record).length).map(record => record.slug).sort(), ["insulin-glargine", "insulin-lispro", "octreotide"]);
  for (const record of compounds) {
    const ids = registryIdentifiers(record);
    assert.deepEqual(atlas.find(entry => entry.slug === record.slug)?.registryIdentifiers, ids);
    assert.deepEqual(search.find(entry => entry.slug === record.slug)?.registryIdentifiers, ids);
    assert.deepEqual(molecularRecord(record).registryIdentifiers, ids);
    for (const id of ids) assert.equal(record.claims.find(c => c.id === id.claimId)?.checkedOn, id.checkedOn);
  }
  for (const [query, expected] of [
    ["UniProtKB P01241", ["hgh", "hgh-fragment-176-191"]], ["p01308", ["insulin"]], ["CID:56843331", ["semaglutide"]],
    ["UNII 839i73s42a", ["liraglutide"]], ["PDB 3LRI", ["igf-1-lr3"]],
    ["UniProt P21781", ["palifermin"]], ["CID 5684333", []], ["PDB 3LR", []], ["UNII 56843331", []],
  ] as const) {
    assert.deepEqual(filterAtlas(atlas, {...emptyAtlasFilters, query}).map(entry => entry.slug).sort(), expected, query);
    assert.deepEqual(searchCatalog(search, {...emptyFilters, q:query}).map(entry => entry.slug), expected, query);
  }
  assert.deepEqual(registryIdentifiers(getCompound("palifermin")!).map(id => [id.value,id.scope]), [["QMS40680K6","Filed substance record"],["P21781","Parent protein reference"]]);
  assert.equal(registryIdentifiers(getCompound("hgh-fragment-176-191")!).find(id => id.kind === "uniprot")?.scope, "Parent protein reference");
  const semaglutide = getCompound("semaglutide")!;
  for (const update of [{checkedOn:undefined}, {placeholder:true}, {url:"https://example.org/compound/56843331"}, {url:"https://pubchem.ncbi.nlm.nih.gov/compound/56843332"}]) {
    const modified = {...semaglutide, claims:semaglutide.claims.map(c=>c.id==="semaglutide-identity"?{...c,...update}:c)};
    assert.deepEqual(registryIdentifiers(modified), []);
  }
  assert.deepEqual(searchCatalog(search, {...emptyFilters, q:"PDB 3LRI", category:getCompound("insulin")!.molecularClass}), []);
});

import { atlasQueryHref, atlasRecordHref, atlasViewHash, emptyAtlasView, filterAtlasView, parseAtlasView } from "./atlas-view";

test("atlas views share exact record, registry and motif context through fragments", () => {
  const entries = molecularAtlas().map(entry => entry.index);
  const view = { record: "hgh", filters: { ...emptyAtlasFilters, query: "UniProtKB P01241", motif: "F L R" } };
  assert.deepEqual(parseAtlasView(atlasViewHash(view)), view);
  assert.equal(atlasRecordHref("insulin"), "/molecular-atlas#atlas-search?record=insulin");
  assert.equal(atlasQueryHref("PDB 3LRI"), "/molecular-atlas#atlas-search?query=PDB+3LRI");
  assert.equal(parseAtlasView("#molecular-relationships"), undefined);
  assert.deepEqual(parseAtlasView("#atlas-search"), emptyAtlasView);
  assert.deepEqual(parseAtlasView("#atlas-search?record=insulin&unknown=ignored")?.filters, emptyAtlasFilters);
  assert.equal(parseAtlasView("#atlas-search?record=..%2Fhgh")?.record, "");
  assert.equal(parseAtlasView("#atlas-search?topology=not-a-topology")?.filters.topology, "");
  assert.equal(parseAtlasView("#atlas-search?query=" + "x".repeat(300))?.filters.query.length, 256);
  assert.equal(atlasViewHash(emptyAtlasView), "#atlas-search");
  assert.equal(filterAtlasView(entries, emptyAtlasView).length, 125);
  assert.deepEqual(filterAtlasView(entries, {...emptyAtlasView, record:"insulin"}).map(entry=>entry.slug), ["insulin"]);
  assert.deepEqual(filterAtlasView(entries, {...emptyAtlasView, record:"not-in-catalog"}), []);
  assert.deepEqual(filterAtlasView(entries, {...emptyAtlasView, filters:{...emptyAtlasFilters,query:"UniProtKB P01241"}}).map(entry=>entry.slug).sort(), ["hgh","hgh-fragment-176-191"]);
  assert.deepEqual(filterAtlasView(entries, view).map(entry=>entry.slug), ["hgh"]);
  assert.deepEqual(filterAtlasView(entries, {...view, record:"insulin"}), []);
  assert.deepEqual(filterAtlasView(entries, {...emptyAtlasView, record:"oxytocin", filters:{...emptyAtlasFilters,motif:"C Y I"}}).map(entry=>entry.slug), ["oxytocin"]);
});

import { knowledgeGraph, knowledgeGraphReport, validateKnowledgeGraph } from "./knowledge-graph";
import { GET as graphExport } from "../app/molecular-graph.json/route";

test("scientific knowledge graph projects checked catalog identities, evidence and relationships deterministically", async () => {
  const {graph, errors} = knowledgeGraphReport(compounds);
  assert.deepEqual(errors, []);
  assert.equal(graph.schemaVersion, 1);
  assert.deepEqual(graph.summary, {
    nodes:{compound:125,catalog_class:15,registry_identifier:135,reference_claim:262},
    edges:{catalog_membership:125,checked_reference:262,sequence_reference:125,annotation_reference:133,precursor_reference:52,registry_reference:136,molecular_relationship:19},
    nodeCount:537,edgeCount:852,
  });
  assert.deepEqual(knowledgeGraph([...compounds].reverse()), graph);
  assert.deepEqual(validateKnowledgeGraph(graph), []);
  const fromGraph = new Map(graph.nodes.map(node => [node.id,node]));
  for (const node of graph.nodes) {
    if (node.type === "reference_claim") {
      const owner = fromGraph.get(node.compoundId);
      assert.equal(owner?.type, "compound");
      if (owner?.type !== "compound") throw new Error("Missing reference owner");
      const claim = getCompound(owner.slug)!.claims.find(c=>c.id===node.claimId)!;
      assert.equal(claim.tier, "reference");
      assert.equal(claim.checkedOn,node.checkedOn);
      assert.equal(claim.url,node.sourceUrl);
      assert.equal(claim.date,node.date);
      assert.notEqual(claim.placeholder,true);
    }
  }
  const parent = graph.edges.filter(edge=>edge.type==="registry_reference" && edge.to==="identifier:uniprot:P01241");
  assert.equal(parent.length,2);
  assert.ok(parent.some(edge=>edge.type==="registry_reference" && edge.from==="compound:hgh-fragment-176-191" && edge.scope==="Parent protein reference"));
  const precursor = graph.edges.find(edge=>edge.type==="precursor_reference" && edge.from==="compound:palifermin");
  assert.ok(precursor?.type==="precursor_reference" && precursor.scope==="parent_protein" && precursor.count===194);
  const relationship = graph.edges.find(edge=>edge.type==="molecular_relationship" && edge.from==="compound:filgrastim" && edge.to==="compound:pegfilgrastim");
  assert.ok(relationship?.type==="molecular_relationship" && relationship.evidence.includes("claim:pegfilgrastim:pegfilgrastim-attachment"));
  assert.ok(!graph.edges.some(e => e.type==="molecular_relationship" && (e.from==="compound:abaloparatide" || e.to==="compound:abaloparatide")));
  const invalid = {...graph,edges:graph.edges.map(edge=>edge===relationship && edge.type==="molecular_relationship"?{...edge,evidence:["claim:insulin:insulin-uniprot"]}:edge)};
  assert.ok(validateKnowledgeGraph(invalid).some(e=>e.includes("invalid or duplicate molecular relationship")));
  const missing = knowledgeGraphReport(compounds.map(record=>record.slug==="pegfilgrastim"?{...record,claims:record.claims.filter(c=>c.id!=="pegfilgrastim-attachment")}:record));
  assert.ok(missing.errors.length);
  assert.ok(!missing.graph.edges.some(e=>e.id===relationship?.id));
  const response = graphExport();
  assert.equal(response.headers.get("X-Robots-Tag"),"noindex");
  assert.deepEqual(await response.json(),JSON.parse(JSON.stringify(graph)));
});
