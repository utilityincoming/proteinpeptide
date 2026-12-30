import { readFilters, searchCatalog, type SearchEntry } from "./catalog-search";
import { CLASS_META, EVIDENCE_TIERS, MARKET_META, TIER_META } from "./compound";
import { toCsv } from "./csv";
import { MASS_BASIS_META } from "./mass-basis";
import { absoluteUrl } from "./site";

export function explore(entries: SearchEntry[], params: URLSearchParams) {
  const filters = readFilters(params);
  const tiers = EVIDENCE_TIERS.filter(t => params.getAll("tier").includes(t));
  const kind = params.get("kind");
  const any = params.get("match") === "any";
  const order = params.get("sort") ?? "name";
  const rangeError = [
    [filters.minResidues, filters.maxResidues],
    [filters.minWeight, filters.maxWeight],
  ].some(([min, max]) => min && max && Number(min) > Number(max));
  const invalidCount = [filters.minResidues, filters.maxResidues, filters.residues]
    .some(n => n && (!Number.isSafeInteger(Number(n)) || Number(n) < 1));
  const invalidMass = [filters.minWeight, filters.maxWeight]
    .some(n => n && (!Number.isFinite(Number(n)) || Number(n) < 0));
  const issue = invalidCount ? "Use whole residue counts of at least 1."
    : invalidMass ? "Use a nonnegative molar mass."
    : rangeError ? "The minimum exceeds the maximum." : "";
  const rows = issue ? [] : searchCatalog(entries, { ...filters, tier: "", cited: "", chart: "", residues: "" }).filter(row => {
    if (kind && row.kind !== kind) return false;
    if (params.get("sequence") === "1" && !row.sequences.length) return false;
    if (!tiers.length) return true;
    return any ? tiers.some(t => row.tiers.includes(t)) : tiers.every(t => row.tiers.includes(t));
  });
  const metric = (row: SearchEntry) => order.startsWith("mass") ? row.weight : row.count;
  rows.sort((a, b) => {
    if (order !== "name") {
      const x = metric(a), y = metric(b);
      if (x == null || y == null) {
        if (x !== y) return x == null ? 1 : -1;
      } else if (x !== y) return order.endsWith("-desc") ? y - x : x - y;
    }
    return a.name.localeCompare(b.name, "en");
  });
  return { rows, tiers, issue, filters };
}

export type ExplorerRow = Pick<SearchEntry,
  "name" | "slug" | "kind" | "category" | "market" | "tiers" | "count" | "weight" | "massBasis">;

export function explorerCsv(rows: ExplorerRow[]) {
  const data = rows.map(r => [
    r.name, r.kind, CLASS_META[r.category].label, MARKET_META[r.market].label,
    r.tiers.map(t => TIER_META[t].short).join(" "), r.count ?? "", r.weight ?? "", MASS_BASIS_META[r.massBasis].label,
    absoluteUrl("/compounds/" + r.slug),
  ]);
  return toCsv([["Compound", "Kind", "Class", "Catalog status", "Cited tiers", "Residues", "Molar mass (g/mol)", "Mass covers", "Record"], ...data]);
}
