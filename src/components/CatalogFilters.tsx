import type { Filters, hiddenByRange } from "@/lib/catalog-search";
import { CLASS_META, EVIDENCE_TIERS, MARKET_META, TIER_META } from "@/lib/compound";
import { MASS_BASES, MASS_BASIS_META, type MassBasis } from "@/lib/mass-basis";
import Link from "next/link";

const field = "mt-1 block min-h-11 w-full rounded-md border border-muted/60 bg-paper-raised px-2 font-normal text-ink";

export function CatalogFilters({ filters, hidden, update }: {
  filters: Filters;
  hidden?: ReturnType<typeof hiddenByRange>;
  update: (key: keyof Filters, value: string) => void;
}) {
  return (
    <>
      <div className="mt-2 grid gap-3 text-sm font-semibold sm:grid-cols-2">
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
        <label>
          Minimum molar mass (g/mol)
          <input className={field} type="number" min="0" step="any" value={filters.minWeight} onChange={(event) => update("minWeight", event.target.value)} />
        </label>
        <label>
          Maximum molar mass (g/mol)
          <input className={field} type="number" min="0" step="any" value={filters.maxWeight} onChange={(event) => update("maxWeight", event.target.value)} />
        </label>
        <label>
          What the mass covers
          <select className={field} value={filters.massBasis} onChange={(event) => update("massBasis", event.target.value)}>
            <option value="">Any</option>
            {MASS_BASES.map(basis => <option key={basis} value={basis}>{MASS_BASIS_META[basis].label}</option>)}
          </select>
        </label>
      </div>
      <p className="mt-2 text-sm text-muted">
        {MASS_BASES.includes(filters.massBasis as MassBasis) ? MASS_BASIS_META[filters.massBasis as MassBasis].meaning
          : "Residue counts cover the amino acid chain. A cited mass can also include attached groups."}{" "}
        <Link href="/method#molar-mass" prefetch={false} className="text-nitrogen underline underline-offset-4">What a molar mass covers</Link>
      </p>
      {hidden && (hidden.mass > 0 || hidden.count > 0) && (
        <ul className="mt-1 text-sm text-muted">
          {hidden.mass > 0 && <li>{hidden.mass} {hidden.mass === 1 ? "record has" : "records have"} no cited mass, so this range hides {hidden.mass === 1 ? "it" : "them"}.</li>}
          {hidden.count > 0 && <li>{hidden.count} {hidden.count === 1 ? "record has" : "records have"} no cited residue count, so this range hides {hidden.count === 1 ? "it" : "them"}.</li>}
        </ul>
      )}
    </>
  );
}
