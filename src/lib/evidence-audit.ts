import {
  EVIDENCE_TIERS, MARKET_LABELS, CATALOG_PARTS, TIER_META, citedClaims, tiersPresent,
  type CatalogPart, type Claim, type Compound, type EvidenceTier, type MarketLabel, type SubstanceKind,
} from "./compound";
import { chainMass, massBasis } from "./mass-basis";
import { molecularData } from "./molecular-data";
import { reminderDays } from "./passage-review";

export type Issue = {
  severity: "error" | "warning";
  code: string;
  /** Record slug, with the claim fragment when one claim caused it. */
  at: string;
  message: string;
};

const dayMs = 86_400_000;

/** Accepts the precision a source supplies. Rejects impossible calendar dates. */
export function isIsoDate(value: string, precision: "any" | "day" = "any") {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const time = Date.parse(value);
    return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value;
  }
  return precision === "any" && /^\d{4}(?:-(?:0[1-9]|1[0-2]))?$/.test(value);
}

/** A stable identifier a reader could look up without the link. */
export function claimIdentifier(claim: Pick<Claim, "source" | "url" | "locator">): string | undefined {
  const text = [claim.source, claim.url, claim.locator?.url].filter(Boolean).join(" ");
  const patterns: [string, RegExp][] = [
    ["PMID", /(?:\bPMID[: ]+|pubmed\.ncbi\.nlm\.nih\.gov\/)(\d+)/],
    ["PMC", /\b(PMC\d+)\b/],
    ["DOI", /\b(10\.\d{4,9}\/[^\s"<>]+?)(?=[.,;]?(?:\s|$))/],
    ["UniProt", /uniprot\.org\/uniprotkb\/([A-Z0-9]+)/],
    ["PubChem CID", /(?:\bCID |pubchem\.ncbi\.nlm\.nih\.gov\/compound\/)(\d+)/],
    ["PubChem protein", /pubchem\.ncbi\.nlm\.nih\.gov\/protein\/([A-Z0-9]+)\b/],
    ["PDB", /(?:rcsb\.org\/(?:structure\/|fasta\/entry\/)|files\.rcsb\.org\/\S*?\/)([0-9A-Za-z]{4})\b/],
    ["GSRS", /gsrs\.ncats\.nih\.gov\/\S*?([0-9a-f]{8}-[0-9a-f-]{27})/],
    ["GSRS", /precision\.fda\.gov\/ginas\/app\/ui\/substances\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\b/i],
    ["GSRS UNII", /precision\.fda\.gov\/ginas\/app\/ui\/substances\/([A-Z0-9]{10})\b/],
    ["DailyMed", /dailymed\.nlm\.nih\.gov\/\S*?setid=([0-9a-f-]{36})/],
    ["Federal Register", /federalregister\.gov\/documents\/\d{4}\/\d{2}\/\d{2}\/([\w-]+?)\//],
    ["FDA application", /\b((?:NDA|BLA)\d{6})\b/],
    ["FDA application", /accessdata\.fda\.gov\/\S*?\/(\d{6})/],
    // The Journal of Endocrinology and Metabolism uses article paths.
    ["Article", /jofem\.org\/index\.php\/jofem\/article\/view\/(\d+)/],
  ];
  for (const [kind, pattern] of patterns) {
    const id = text.match(pattern)?.[1];
    if (id) return `${kind} ${id}`;
  }
}

export const isRegistryLookup = (claim: Pick<Claim, "source">) => /registry lookup/i.test(claim.source);
const isRegulatory = (claim: Claim) => /\b(?:dailymed\.nlm\.nih\.gov|accessdata\.fda\.gov|federalregister\.gov)\b/.test(`${claim.url} ${claim.locator?.url}`);

const allowed: Record<CatalogPart, { kind: SubstanceKind; markets: readonly MarketLabel[] }> = {
  proteins: { kind: "protein", markets: ["approved", "discontinued", "reference"] },
  prescribed_peptides: { kind: "peptide", markets: ["approved", "discontinued"] },
  research_peptides: { kind: "peptide", markets: ["research_use_only"] },
};

const lowTrust: readonly EvidenceTier[] = ["vendor_reported", "community"];
const studyTiers: readonly EvidenceTier[] = ["clinical", "preclinical"];

function auditClaim(record: Compound, claim: Claim, asOf: string, mixed: boolean): Issue[] {
  const issues: Issue[] = [];
  const at = `${record.slug}#claim-${claim.id}`;
  const error = (code: string, message: string) => issues.push({ severity: "error", code, at, message });
  const warn = (code: string, message: string) => issues.push({ severity: "warning", code, at, message });

  if (!claim.text.trim()) error("claim-text", "Claim text is empty");
  if (!EVIDENCE_TIERS.includes(claim.tier) || !TIER_META[claim.tier]) error("tier", `Unknown evidence tier ${String(claim.tier)}`);
  if (claim.placeholder) {
    warn("placeholder", "Placeholder citation still needs its source");
    return issues;
  }

  if (!claim.source.trim()) error("source", "Source name is empty");
  if (!claim.url?.trim()) error("citation-url", "Citation URL is missing");
  for (const href of [claim.url, claim.locator?.url]) {
    if (href && !(URL.canParse(href) && new URL(href).protocol === "https:")) error("citation-url", `Invalid citation URL ${href}`);
  }
  if (!claimIdentifier(claim)) error("citation-id", "No recognized identifier in the source name or URL");

  const lookup = isRegistryLookup(claim);
  if (!claim.date) error("date", "Source date is missing");
  else if (!isIsoDate(claim.date, lookup ? "day" : "any")) error("date", `Invalid ${lookup ? "lookup" : "source"} date ${claim.date}`);
  else if (claim.date > asOf) error("date", `Source date ${claim.date} is in the future`);
  else if (lookup && Date.parse(asOf) - Date.parse(claim.date) >= reminderDays * dayMs) {
    warn("stale-lookup", `Registry lookup from ${claim.date} is at least ${reminderDays} days old`);
  }

  if (!claim.checkedOn) warn("passage-check", "No recorded passage check");
  else if (!isIsoDate(claim.checkedOn, "day")) error("checked-on", `Invalid check date ${claim.checkedOn}`);
  else if (claim.checkedOn > asOf) error("checked-on", `Check date ${claim.checkedOn} is in the future`);
  else if (claim.checkedOn < claim.date) error("checked-on", `Check date ${claim.checkedOn} is before the source date ${claim.date}`);
  else if (claim.checkedOn > record.lastReviewed) error("checked-on", `Check date ${claim.checkedOn} is after the record review ${record.lastReviewed}`);

  if (claim.limitation !== undefined && !claim.limitation.trim()) error("caveat", "Limitation is present but empty");
  else if (mixed && lowTrust.includes(claim.tier) && !claim.limitation) {
    error("caveat", `${TIER_META[claim.tier].short} claim sits beside CLIN or PRE evidence without a limitation`);
  }
  if (claim.tier === "clinical" && !isRegulatory(claim) && !claim.limitation) warn("clinical-limitation", "Clinical study has no limitation");
  if (record.market === "research_use_only" && isRegulatory(claim)) {
    warn("ruo-label", "Research-use-only record cites a product label or FDA document");
  }
  return issues;
}

export function auditRecords(records: readonly Compound[], asOf: string): Issue[] {
  if (!isIsoDate(asOf, "day")) throw new Error("Expected a valid YYYY-MM-DD audit date");
  const slugs = new Set<string>();
  return records.flatMap(record => {
    const issues: Issue[] = [];
    const at = record.slug;
    const error = (code: string, message: string) => issues.push({ severity: "error", code, at, message });

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.slug)) error("slug", "Slug is not URL safe");
    if (slugs.has(record.slug)) error("slug", "Slug is repeated");
    slugs.add(record.slug);
    if (!isIsoDate(record.lastReviewed, "day")) error("last-reviewed", `Invalid review date ${record.lastReviewed}`);
    else if (record.lastReviewed > asOf) error("last-reviewed", `Review date ${record.lastReviewed} is in the future`);

    const rule = CATALOG_PARTS.includes(record.part) ? allowed[record.part] : undefined;
    if (!rule) error("status", `Unknown catalog part ${record.part}`);
    else {
      if (record.kind !== rule.kind) error("status", `${record.kind} filed under ${record.part}`);
      if (!MARKET_LABELS.includes(record.market) || !rule.markets.includes(record.market)) {
        error("status", `${record.market} is inconsistent with ${record.part}`);
      }
    }

    const cited = citedClaims(record).filter(claim => !claim.placeholder);
    if (["approved", "discontinued"].includes(record.market) && !cited.some(isRegulatory)) {
      issues.push({ severity: "warning", code: "status-source", at, message: `Filed as ${record.market} without an FDA or DailyMed citation` });
    }

    const ids = new Set<string>();
    const mixed = cited.some(claim => studyTiers.includes(claim.tier));
    for (const claim of record.claims) {
      if (ids.has(claim.id)) error("claim-id", `Claim id ${claim.id} is repeated`);
      ids.add(claim.id);
      issues.push(...auditClaim(record, claim, asOf, mixed));
    }

    const molecular = molecularData(record);
    const sum = chainMass(molecular.chains);
    // Separate chains joined by disulfide bonds weigh less than their plain sum.
    if (molecular.chains.length > 1 && sum !== undefined && massBasis(molecular) === "chain") {
      issues.push({
        severity: "warning", code: "mass-disulfide", at,
        message: `Cited mass ${molecular.weight} matches ${molecular.chains.length} separate chains (${sum.toFixed(1)}) with no disulfide bonds`,
      });
    }
    return issues;
  });
}

function tally<T extends string>(values: readonly T[]) {
  const counts: Partial<Record<T, number>> = {};
  for (const value of values) counts[value] = (counts[value] ?? 0) + 1;
  return counts;
}

export function inventory(records: readonly Compound[]) {
  const claims = records.flatMap(record => citedClaims(record));
  const lookups = claims.filter(isRegistryLookup);
  const molecules = records.map(molecularData);
  const range = (dates: string[]) => {
    const sorted = dates.filter(Boolean).sort();
    return { oldest: sorted[0], latest: sorted.at(-1) };
  };
  return {
    records: records.length,
    parts: Object.fromEntries(CATALOG_PARTS.map(part => {
      const rows = records.filter(record => record.part === part);
      return [part, { records: rows.length, claims: rows.flatMap(citedClaims).length, markets: tally(rows.map(row => row.market)) }];
    })),
    claims: claims.length,
    // List every tier so an unused one reads as zero.
    tiers: Object.fromEntries(EVIDENCE_TIERS.map(tier => [TIER_META[tier].short, {
      claims: claims.filter(claim => claim.tier === tier).length,
      records: records.filter(record => tiersPresent(record).includes(tier)).length,
    }])),
    dates: {
      registryLookups: { claims: lookups.length, ...range(lookups.map(claim => claim.date)) },
      sourceDates: { claims: claims.length - lookups.length, ...range(claims.filter(claim => !isRegistryLookup(claim)).map(claim => claim.date)) },
      passageChecks: { claims: claims.filter(claim => claim.checkedOn).length, ...range(claims.map(claim => claim.checkedOn ?? "")) },
    },
    molecular: {
      residueCount: molecules.filter(m => m.count !== undefined).length,
      sequenceForAlignment: molecules.filter(m => m.chains.length).length,
      residueNotation: molecules.filter(m => m.notation).length,
      precursorLength: molecules.filter(m => m.precursorCount !== undefined).length,
      molarMass: molecules.filter(m => m.weight !== undefined).length,
      massBasis: tally(molecules.map(massBasis)),
    },
  };
}
