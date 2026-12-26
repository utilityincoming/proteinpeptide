// Write docs/evidence-audit.md and docs/content-gap-report.md from the filed
// records. Append a YYYY-MM-DD date to set the audit date. Lists are derived.
// The editorial leads below name claims, so a removed claim stops the script.
import { writeFileSync } from "node:fs";
import { getCompound, compounds } from "../src/lib/catalog";
import { indexableComparisonPairs, reviewedComparisonPairs } from "../src/lib/compare-pairs";
import { PART_META, TIER_META, citedClaims, tiersPresent, type Compound, type EvidenceTier } from "../src/lib/compound";
import { correctionNotice } from "../src/lib/correction-notices";
import { auditRecords, claimIdentifier, inventory, isRegistryLookup } from "../src/lib/evidence-audit";
import { guides } from "../src/lib/guides";
import { MASS_BASES, MASS_BASIS_META } from "../src/lib/mass-basis";
import { molecularData } from "../src/lib/molecular-data";
import { reminderDays } from "../src/lib/passage-review";

const asOf = process.argv[2] ?? new Date().toISOString().slice(0, 10);
const issues = auditRecords(compounds, asOf);
const report = inventory(compounds);
const site = "https://proteinpeptide.com";

const table = (head: string[], rows: (string | number)[][]) =>
  [head, head.map(() => "---"), ...rows].map(row => `| ${row.join(" | ")} |`).join("\n");
const record = (slug: string) => {
  const compound = getCompound(slug);
  if (!compound) throw new Error(`Unknown record ${slug}`);
  return compound;
};
const recordLink = ({ slug, name }: Compound) => `[${name}](${site}/compounds/${slug})`;
const claimLink = (path: string) => {
  const [slug, id] = path.split("#");
  const claim = citedClaims(record(slug)).find(item => item.id === id);
  if (!claim) throw new Error(`Unknown claim ${path}`);
  return `[${record(slug).name} · ${id}](${site}/compounds/${slug}#claim-${id})`;
};
const nextReminder = (date: string) => new Date(Date.parse(date) + reminderDays * 86_400_000).toISOString().slice(0, 10);

function auditDoc() {
  const { registryLookups, sourceDates, passageChecks } = report.dates;
  const rows = compounds.map(compound => {
    const lookups = citedClaims(compound).filter(isRegistryLookup).map(claim => claim.date).sort();
    const { count, weight } = molecularData(compound);
    return [
      recordLink(compound), compound.market.replaceAll("_", " "),
      tiersPresent(compound).map(tier => TIER_META[tier].short).join(", "), citedClaims(compound).length,
      lookups[0] ?? "none", compound.lastReviewed, count ?? "none", weight ?? "none",
    ];
  });
  const warnings = Map.groupBy(issues, issue => `${issue.severity} · ${issue.code}`);
  return `# Evidence data audit

Generated ${asOf} by \`npm run report:evidence\`. Edit \`scripts/evidence-reports.ts\` instead of this file.

Run \`npm run check:evidence\` for the rules alone. An error fails the command and CI. A warning is an editorial lead.

## Schema

The types live in \`src/lib/compound.ts\`. Records come from \`src/lib/catalog.ts\`, \`src/lib/catalog-stubs.ts\` and \`src/lib/research.ts\`.

- \`source\` and \`url\` hold the citation. The identifier is read from those two fields and \`locator\`.
- \`date\` holds the publication date, or the lookup date when the source name says "Registry lookup".
- \`checkedOn\` holds the passage check. It is separate from both.
- \`limitation\` holds the caveat. No separate conflict field exists.
- Residue count, sequence and molar mass are read from claim text by \`src/lib/molecular-data.ts\`.

## Totals

${table(["Part", "Records", "Claims", "Status"], Object.entries(report.parts).map(([part, row]) => [
  PART_META[part as keyof typeof PART_META].label, row.records, row.claims,
  Object.entries(row.markets).map(([market, count]) => `${market.replaceAll("_", " ")} ${count}`).join(", "),
]))}

${table(["Tier", "Claims", "Records"], Object.entries(report.tiers).map(([tier, row]) => [tier, row.claims, row.records]))}

The 3P, VEN and COMM rules guard future entries. ${["3P", "VEN", "COMM"].every(tier => !report.tiers[tier].claims) ? "No filed claim uses those tiers today, so the caveat rule has nothing to check yet. Its unit tests use sample records." : "Filed claims use at least one of those tiers."}

${table(["Date type", "Claims", "Oldest", "Latest"], [
  ["Registry lookup", registryLookups.claims, registryLookups.oldest ?? "none", registryLookups.latest ?? "none"],
  ["Publication or label", sourceDates.claims, sourceDates.oldest ?? "none", sourceDates.latest ?? "none"],
  ["Passage check", passageChecks.claims, passageChecks.oldest ?? "none", passageChecks.latest ?? "none"],
])}

${table(["Molecular detail", "Records"], [
  ["Residue count", report.molecular.residueCount],
  ["Residue notation", report.molecular.residueNotation],
  ["Sequence that can be aligned", report.molecular.sequenceForAlignment],
  ["Precursor length only", report.molecular.precursorLength],
  ["Molar mass", report.molecular.molarMass],
  ...MASS_BASES.map(basis => [`Mass basis · ${MASS_BASIS_META[basis].label}`, report.molecular.massBasis[basis] ?? 0]),
])}

## Findings

${warnings.size ? [...warnings].map(([code, list]) => `### ${code} (${list.length})\n\n${list.map(({ at, message }) => `- \`${at}\` · ${message}`).join("\n")}`).join("\n\n") : "No errors or warnings."}

${issues.some(issue => issue.code === "status-source") ? "The \`status-source\` list does not question the filed status. It marks records where a reader cannot check that status from a cited label or FDA document."
  : "Every approved or discontinued record cites a DailyMed label or an FDA document."}

## Metadata the schema does not hold

These are proposals. No field has been added and no record needs migrating. Each would be optional and would need a cited source.

${table(["Detail", "Held today", "Possible field", "Value"], [
  ["Chain count", "Read from notation when every chain is listed", "`chains?: { name; residues }[]` on `Compound`", "Separates insulin's two chains from single-chain peptides. Covers assembled proteins such as hemoglobin."],
  ["Modifications and conjugations", "Prose or notation in a claim", "`modifications?: { kind; position?; claimId }[]` on `Compound`", "Explains why a mass differs from the plain chain. Covers fatty acids, PEG, amide caps and disulfide bonds."],
  ["Approval and discontinuation dates", "Prose in some label claims", "`regulatoryEvents?: { event; date; claimId }[]` on `Compound`", "Gives the status label a date and a source."],
  ["Assay type", "Nothing. No 3P or VEN claim is filed", "`assay?: { method; sample?; lab? }` on `Claim`", "Tells an HPLC purity figure from a mass spectrometry identity check. Add it with the first such claim."],
  ["Salt or free base", "Nothing", "`massForm?: \"free\" \\| \"salt\"` on `Claim`", "Vendors often quote the acetate or trifluoroacetate mass."],
])}

## Records

${table(["Record", "Status", "Tiers", "Claims", "Oldest lookup", "Reviewed", "Residues", "Molar mass (g/mol)"], rows)}
`;
}

// Read from the filed claims on 2026-12-23. Each needs an editor before it ships.
const conflicts: { title: string; note: string; claims: string[] }[] = [
  { title: "Two sepsis trials of thymosin alpha-1", note: "ETASS reported a lower death rate with an interval that crosses 1. The TESTS trial found almost no difference.", claims: ["thymosin-alpha-1#pmid-23327199", "thymosin-alpha-1#pmid-39814420"] },
  { title: "Darbepoetin in TREAT", note: "Neither primary outcome differed significantly. Stroke was more common with darbepoetin.", claims: ["darbepoetin#pmid-19880844"] },
  { title: "Extended-release exenatide in EXSCEL", note: "The cardiovascular result did not reach superiority.", claims: ["exenatide#pmid-28910237"] },
  { title: "Desmopressin in women with nocturia", note: "The primary endpoint did not differ significantly. A separate sleep measure did.", claims: ["desmopressin#pmid-31397969"] },
  { title: "Ipamorelin after bowel surgery", note: "Recovery time did not differ significantly from placebo.", claims: ["ipamorelin#pmid-25331030"] },
  { title: "LL-37 for venous leg ulcers", note: "Neither dose group differed significantly from placebo. A subgroup finding needs its own trial.", claims: ["ll-37#pmid-34687253"] },
  { title: "GHK-Cu after laser resurfacing", note: "Time to resolution of redness did not differ significantly in 13 completers. The record also cites collagen synthesis in cells.", claims: ["ghk-cu#pmid-16847171"] },
  { title: "No difference from an active comparator", note: "These trials cannot show equivalence.", claims: ["leuprolide#pmid-21300339", "nafarelin#pmid-16038370", "selank#pmid-18454096"] },
  { title: "Insulins and adiponectin", note: "Three small studies measured a blood marker and reported a mix of rises, falls and no significant difference.", claims: ["adiponectin#pmid-21593292", "adiponectin#pmid-23512415", "adiponectin#pmid-27150701"] },
  { title: "Hormone and marker tests with no significant difference", note: "These concern a measurement, not a treatment benefit.", claims: ["aod-9604#aod-9604-igf", "hexarelin#pmid-9156035", "shlp2#pmid-32271093"] },
  { title: "Case and control groups with no significant difference", note: "Useful beside other studies that report the marker as raised or lowered.", claims: ["amh#pmid-35477042", "kit-ligand#pmid-35023029", "thrombopoietin#pmid-15776003", "vegf-b#pmid-25001655"] },
];

const corrected = compounds.filter(compound => citedClaims(compound).some(claim =>
  correctionNotice(claimIdentifier(claim)?.match(/^PMID (\d+)$/)?.[1])));

const guideIdeas: { slug: string; question: string; records: string[] }[] = [
  { slug: "primary-endpoint-not-met", question: "What can a trial still tell you when its main result shows no difference?", records: ["darbepoetin", "desmopressin", "exenatide", "ipamorelin", "ll-37", "thymosin-alpha-1"] },
  { slug: "no-difference-vs-equivalence", question: "Why does a nonsignificant difference not show that two drugs match?", records: ["leuprolide", "nafarelin", "selank", "ghk-cu"] },
  { slug: "corrected-trial-reports", question: "Which cited papers were corrected, and did the quoted figure change?", records: corrected.map(({ slug }) => slug) },
  { slug: "molar-mass-and-modifications", question: "Why does a listed mass differ from the sum of its residues?", records: ["insulin", "insulin-aspart", "insulin-detemir", "aod-9604", "hgh-fragment-176-191", "sermorelin", "bremelanotide", "melanotan-ii"] },
];

function gapDoc() {
  const missing = (tier: EvidenceTier) => compounds.filter(compound => !tiersPresent(compound).includes(tier));
  const lookups = compounds.flatMap(compound => {
    const dates = citedClaims(compound).filter(isRegistryLookup).map(claim => claim.date).sort();
    return dates.length ? [{ compound, oldest: dates[0] }] : [];
  }).sort((a, b) => a.oldest.localeCompare(b.oldest));
  const stale = lookups.filter(({ oldest }) => nextReminder(oldest) <= asOf);
  const pairs = reviewedComparisonPairs();
  const indexed = indexableComparisonPairs().length;
  const taken = new Set(guides.map(guide => guide.slug));
  const ideas = guideIdeas.map(idea => {
    if (taken.has(idea.slug)) throw new Error(`Guide ${idea.slug} already exists`);
    idea.records.forEach(record);
    const ready = pairs.filter(({ first, second }) => idea.records.includes(first.slug) && idea.records.includes(second.slug));
    if (!ready.length) throw new Error(`Guide ${idea.slug} has no reviewed pair`);
    return { ...idea, ready };
  });
  // Different classes, one shared study. Reviewed pairs always share a class.
  const shared = compounds.flatMap((a, i) => compounds.slice(i + 1).flatMap(b => {
    if (a.molecularClass === b.molecularClass) return [];
    const ids = citedClaims(b).map(claim => claim.id);
    const common = citedClaims(a).filter(claim => claim.tier !== "reference" && ids.includes(claim.id));
    return common.length ? [{ slug: [a.slug, b.slug].sort().join("-vs-"), common }] : [];
  }));

  return `# Content gap report

Generated ${asOf} by \`npm run report:evidence\`. Edit \`scripts/evidence-reports.ts\` instead of this file. See the [evidence data audit](evidence-audit.md) for the full inventory.

A gap here means the catalog cites nothing in that tier. It does not mean that no such study exists.

## a. Records missing a CLIN, PRE or REF citation

${(["clinical", "reference", "preclinical"] as const).map(tier => {
  const rows = missing(tier);
  return `### No ${TIER_META[tier].short} citation (${rows.length})\n\n${Object.entries(Object.groupBy(rows, row => row.part)).map(([part, list]) =>
    `- **${PART_META[part as keyof typeof PART_META].label}** (${list!.length}): ${list!.map(recordLink).join(", ")}`).join("\n")}`;
}).join("\n\n")}

Start with the REF gaps, which a registry lookup can close. A missing PRE citation matters least on approved products.

## b. Records with stale lookup dates

A lookup is stale after ${reminderDays} days, the threshold \`check:freshness\` uses for passage checks. **${stale.length} of ${lookups.length} records with a registry lookup are stale on ${asOf}.** The first reminder falls on ${nextReminder(lookups[0].oldest)}.

${stale.length ? table(["Record", "Oldest lookup"], stale.map(({ compound, oldest }) => [recordLink(compound), oldest]))
  : `The oldest lookups come due first:\n\n${table(["Oldest lookup", "Reminder", "Records"], [...Map.groupBy(lookups, row => row.oldest)].slice(0, 5)
    .map(([date, rows]) => [date, nextReminder(date), rows.map(row => recordLink(row.compound)).join(", ")]))}`}

## c. Candidates for an "Evidence Conflicts & Null Results" module

These come from the wording of filed claims. The single-compound entries for thymosin alpha-1, darbepoetin, exenatide, desmopressin, ipamorelin, LL-37 and GHK-Cu are published at [/null-results](https://proteinpeptide.com/null-results). An editor should read each remaining paper before adding it.

${conflicts.map(({ title, note, claims }) => `- **${title}.** ${note} ${claims.map(claimLink).join(", ")}`).join("\n")}

### Records citing a corrected paper (${corrected.length})

${corrected.map(recordLink).join(", ")}. The notices are in \`src/lib/correction-notices.ts\`.

## d. Candidate comparisons and guides

All ${pairs.length} same-class pairs already have a reviewed page. The sitemap lists ${indexed} of them. ${shared.length ? `Records in different classes share a cited study in ${shared.length === 1 ? "one case" : `${shared.length} cases`}:

${shared.map(({ slug, common }) => `- \`/compare/${slug}\` · ${common.map(claim => `[${claim.source}](${claim.url})`).join(", ")}`).join("\n")}

Publishing one would mean changing the same-class rule in \`src/lib/compare-pairs.ts\`.` : "No records in different classes share a cited study."}

None of these guide slugs is in use. Each has at least one reviewed pair to build on.

${table(["Slug", "Question", "Records", "Reviewed pairs"], ideas.map(({ slug, question, records, ready }) => [
  `\`/topics/${slug}\``, question, records.map(name => record(name).name).join(", "),
  `${ready.length}, such as \`${ready[0].slugs}\``,
]))}
`;
}

writeFileSync("docs/evidence-audit.md", auditDoc());
writeFileSync("docs/content-gap-report.md", gapDoc());
console.log(`Wrote docs/evidence-audit.md and docs/content-gap-report.md for ${asOf}.`);
