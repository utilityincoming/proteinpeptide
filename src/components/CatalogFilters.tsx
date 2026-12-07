import type { Filters } from "@/lib/catalog-search";
import { CLASS_META, EVIDENCE_TIERS, MARKET_META, TIER_META } from "@/lib/compound";

const field = "mt-1 block min-h-11 w-full rounded-md border border-muted/60 bg-paper-raised px-2 font-normal text-ink";

export function CatalogFilters({ filters, update }: {
  filters: Filters;
  update: (key: keyof Filters, value: string) => void;
}) {
  return (
    <details open={Object.entries(filters).some(([key, value]) => key !== "q" && value !== "") || undefined}>
      <summary className="cursor-pointer py-2 font-sans text-sm font-semibold text-nitrogen">Advanced filters</summary>
      <div className="mt-2 grid gap-3 font-sans text-sm font-semibold sm:grid-cols-2">
        <label>
          Evidence tier
          <select className={field} value={filters.tier} onChange={(event) => update("tier", event.target.value)}>
            <option value="">Any tier</option>
            {EVIDENCE_TIERS.map((tier) => <option key={tier} value={tier}>{TIER_META[tier].label}</option>)}
          </select>
        </label>
        <label>
          Catalog status
          <select className={field} value={filters.market} onChange={(event) => update("market", event.target.value)}>
            <option value="">Any status</option>
            {Object.values(MARKET_META).map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <label>
          Category
          <select className={field} value={filters.category} onChange={(event) => update("category", event.target.value)}>
            <option value="">Any category</option>
            {Object.values(CLASS_META).map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <label>
          Minimum residues
          <input className={field} type="number" min="1" step="1" value={filters.minResidues} onChange={(event) => update("minResidues", event.target.value)} />
        </label>
        <label>
          Maximum residues
          <input className={field} type="number" min="1" step="1" value={filters.maxResidues} onChange={(event) => update("maxResidues", event.target.value)} />
        </label>
        <label>
          Exact residue count
          <input className={field} type="number" min="1" step="1" value={filters.residues} onChange={(event) => update("residues", event.target.value)} />
        </label>
        <label className="flex min-h-11 items-center gap-2 self-end">
          <input type="checkbox" className="size-5 accent-nitrogen" checked={filters.cited === "1"} onChange={(event) => update("cited", event.target.checked ? "1" : "")} />
          Cited only (verified, non-placeholder sources)
        </label>
        <label>
          Minimum molar mass (g/mol)
          <input className={field} type="number" min="0" step="any" value={filters.minWeight} onChange={(event) => update("minWeight", event.target.value)} />
        </label>
        <label>
          Maximum molar mass (g/mol)
          <input className={field} type="number" min="0" step="any" value={filters.maxWeight} onChange={(event) => update("maxWeight", event.target.value)} />
        </label>
      </div>
      <p className="mt-2 font-sans text-xs text-muted">Molar mass and residue filters match records with those values available from cited data.</p>
    </details>
  );
}
