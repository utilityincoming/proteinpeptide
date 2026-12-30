import type { EvidenceTier } from "./compound";
import type { EvidenceSource } from "./evidence-copy";

export type Cell = {
  text: string;
  /** Short line above the text, such as a trial name. */
  heading?: string;
  href?: string;
  source?: EvidenceSource;
  sourceLabel?: string;
};

/** Plain data built on the server, so the browser never loads the trial catalog. */
export type ComparisonProfile = {
  slug: string;
  name: string;
  className: string;
  status: string;
  highestTier: { id: EvidenceTier; label: string } | null;
  tiers: string[];
  claimCount: number;
  residues: { count: number; source?: EvidenceSource; basis: string } | null;
  sequence: { text: string; source?: EvidenceSource } | null;
  mass: { value: number; source?: EvidenceSource } | null;
  massBasis: string;
  endpoints: Cell[];
  caveats: Cell[];
  target: Cell | null;
};

export type ComparisonRow = {
  id: string;
  label: string;
  cells: Cell[][];
  /** Null when the row describes the pair itself. */
  differs: boolean | null;
};

const missing: Cell = { text: "Not recorded" };

export function comparisonRows(profiles: readonly ComparisonProfile[]): ComparisonRow[] {
  function row(id: string, label: string, cell: (profile: ComparisonProfile) => Cell | Cell[]): ComparisonRow {
    const cells = profiles.map(profile => [cell(profile)].flat());
    const values = cells.map(list => list.map(({ heading, text }) => `${heading ?? ""}|${text}`).join("\n"));
    return { id, label, cells, differs: new Set(values).size > 1 };
  }

  const rows = [
    row("class", "Molecular class", p => ({ text: p.className })),
    row("status", "Regulatory / filing status", p => ({ text: p.status })),
    row("highest-tier", "Highest evidence tier", p => p.highestTier
      ? { text: p.highestTier.label, href: `/compounds/${p.slug}#tier-${p.highestTier.id}` } : { text: "None" }),
    row("tiers", "Evidence tiers present", p => ({ text: p.tiers.join(", ") || "None" })),
    row("claims", "Cited claims", p => ({ text: String(p.claimCount), href: `/compounds/${p.slug}#claims` })),
    row("residues", "Residue count", p => p.residues
      ? { text: `${p.residues.count} residues`, href: `/compounds/${p.slug}#architecture`, source: p.residues.source, sourceLabel: p.residues.basis } : missing),
  ];

  // A delta needs exactly one baseline.
  if (profiles.length === 2) {
    const [a, b] = profiles;
    const delta = a.residues && b.residues ? b.residues.count - a.residues.count : undefined;
    rows.push({
      id: "residue-delta", label: "Residue delta", differs: null,
      cells: delta === undefined
        ? [[{ text: "Not computable" }], [{ text: "Needs a cited count on both records" }]]
        : [[{ text: "Baseline" }], [{ text: `${delta > 0 ? "+" : ""}${delta} residues vs ${a.name}` }]],
    });
  }

  rows.push(
    row("sequence", "Sequence summary", p => p.sequence ?? { text: "No cited sequence" }),
    row("mass", "Molar mass", p => p.mass
      ? { text: `${p.mass.value} g/mol`, source: p.mass.source, sourceLabel: "Reported in reference" } : missing),
    row("mass-basis", "What the mass covers", p => ({ text: p.massBasis })),
    row("endpoints", "Key trial endpoints", p => p.endpoints),
    row("caveats", "Evidence caveats", p => p.caveats),
  );
  if (profiles.some(p => p.target)) rows.push(row("target", "Primary mechanism / target", p => p.target ?? missing));
  return rows;
}
