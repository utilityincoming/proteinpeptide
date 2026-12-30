import Link from "next/link";
import { atlasRecordHref } from "@/lib/atlas-view";
import { MolecularRelationships } from "./MolecularRelationships";
import type { Compound } from "@/lib/compound";
import type { comparativeArchitecture } from "@/lib/comparison-architecture";
import { BackboneSchematic } from "./BackboneSchematic";

type Comparison = NonNullable<ReturnType<typeof comparativeArchitecture>>;
type Architecture = Comparison["first"];
type Alignment = NonNullable<Comparison["alignment"]>;
type Difference = Alignment["differences"][number];

const sourceLink = "text-nitrogen underline underline-offset-4";

function ArchitectureColumn({ record, architecture }: { record: Compound; architecture: Architecture }) {
  const path = `/compounds/${record.slug}`;
  const count = architecture.tracks.reduce((n, track) => n + track.residues.length, 0);
  return (
    <div data-comparison-architecture-record={record.slug} className="flex min-w-0 flex-col rounded-lg border border-rule bg-paper-raised p-4">
      <h3 className="font-serif text-xl leading-tight [overflow-wrap:anywhere]">
        <Link href={path + "#architecture"} prefetch={false} className={sourceLink}>{record.name}</Link>
      </h3>
      <a data-atlas-focus={record.slug} href={atlasRecordHref(record.slug)} className={`inline-flex min-h-11 items-center text-sm ${sourceLink}`}>Explore in atlas</a>
      <p className="mt-2 text-sm tabular-nums text-muted">{count} residues · {architecture.tracks.length} {architecture.tracks.length === 1 ? "displayed chain" : "displayed chains"}</p>
      <div className="mt-3 flex min-h-32 items-center justify-center rounded-lg border border-rule bg-paper px-1 py-2 sm:px-3">
        <BackboneSchematic name={record.name} architecture={architecture} />
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">{architecture.numbering}</p>
      {architecture.provenance && <p className="mt-2 text-xs text-muted">{architecture.provenance.form}</p>}
      {architecture.molecular.precursorReference?.kind === "parent_protein" && <p data-precursor-scope="parent_protein" className="mt-2 text-xs text-muted">
        <Link href={path + "#claim-" + architecture.molecular.precursorReference.claimId} prefetch={false} className={sourceLink}>{architecture.molecular.precursorReference.label}</Link> · {architecture.molecular.precursorReference.count} residues
      </p>}
      <ul className="mt-3 flex-1 space-y-2 text-sm leading-relaxed text-ink-soft">
        {architecture.features.map(feature => (
          <li key={feature.label} data-comparison-feature={feature.kind}>
            <Link href={path + "#claim-" + feature.claimId} prefetch={false} className={sourceLink}>{feature.label}</Link>
          </li>
        ))}
      </ul>
      {record.slug.startsWith("insulin-") && architecture.tracks.length === 2 &&
        <Link href="/compounds/insulin#claim-insulin-uniprot" prefetch={false} className={`mt-2 text-sm ${sourceLink}`}>Mature human insulin baseline</Link>}
      <Link href={path + "#claim-" + architecture.sequenceClaimId} prefetch={false} className={`mt-3 inline-flex min-h-11 items-center border-t border-rule text-sm ${sourceLink}`}>Filed sequence reference</Link>
    </div>
  );
}

function residues(values: Difference["first"]) {
  if (!values.length) return "—";
  const prefix = values[0].chain ? values[0].chain + " · " : "";
  if (values.length === 1) return `${prefix}${values[0].position} · ${values[0].token}`;
  const range = `${values[0].position}–${values.at(-1)!.position}`;
  return `${prefix}${range} · ${values.length <= 8 ? values.map(value => value.token).join(" ") : values.length + " residues"}`;
}

const labels = { different: "Different tokens", first_only: "First only", second_only: "Second only" } as const;

function DifferenceTable({ alignment, first, second }: { alignment: Alignment; first: Compound; second: Compound }) {
  const { counts, differences, method } = alignment;
  return (
    <div className="mt-5 border-t border-rule pt-4" data-token-comparison={method}>
      <h3 className="font-serif text-xl">Backbone residue differences</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        {method === "hgh_window" ? "Compared in the mature HGH C-terminal window using the filed fragment positions."
          : method === "pth_window" ? "Compared in the mature PTH numbering window; teriparatide contains positions 1–34 only."
          : method === "neurotrophin_cystines" ? "Corresponding filed disulfide cysteines are aligned in mature-chain coordinates; intervening tokens use global alignment. This is a sequence comparison, not a 3D superposition."
          : method === "igf_domain" ? "Compared using the filed IGF-1 domain offsets, including the deposited LR3 extension and DES truncation."
          : method === "insulin_chains" ? "Compared by mature insulin chain A and B positions independently; C-terminal extensions remain in their own chain."
          : "Computed global alignment of the filed residue tokens (match +2, mismatch −1, gap −2). Nonstandard residues stay intact."}{" "}
        Positions below restart at 1 on each displayed chain. This is a backbone comparison, not a chemical or functional equivalence test.
      </p>
      <dl className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
        {([
          ["Matching tokens", counts.match],
          ["Different tokens", counts.different],
          ["First only", counts.first_only],
          ["Second only", counts.second_only],
        ] as const).map(([label, count]) => (
          <div key={label} className="rounded-lg border border-rule bg-paper-raised p-3">
            <dt className="text-muted">{label}</dt>
            <dd className="mt-1 font-serif text-2xl tabular-nums">{count}</dd>
          </div>
        ))}
      </dl>
      {differences.length === 0 ? (
        <p className="mt-3 text-sm font-semibold text-ink-soft">All aligned residue tokens match. The cited structural annotations above still need to be compared separately.</p>
      ) : (
        <div role="region" aria-label="Backbone residue differences table" tabIndex={0} className="mt-4 max-w-full overflow-x-auto rounded-sm">
          <table className="w-full min-w-[27rem] border-collapse text-left text-sm">
            <caption className="sr-only">Differences in the displayed backbone sequences</caption>
            <thead className="border-b border-rule text-muted">
              <tr><th scope="col" className="py-2 pr-3">Difference</th>
                <th scope="col" className="py-2 pr-3">{first.name}</th>
                <th scope="col" className="py-2">{second.name}</th></tr>
            </thead>
            <tbody>
              {differences.map((difference, i) => (
                <tr key={i} data-token-difference={difference.kind} className="border-b border-rule">
                  <th scope="row" className="py-2 pr-3 font-normal">{labels[difference.kind]}</th>
                  <td className="py-2 pr-3 font-mono">{residues(difference.first)}</td>
                  <td className="py-2 font-mono">{residues(difference.second)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function ComparativeArchitecture({ first, second, comparison }: { first: Compound; second: Compound; comparison: Comparison }) {
  return (
    <section id="comparative-architecture" data-comparative-architecture="" aria-labelledby="comparative-architecture-heading" className="my-8 scroll-mt-24 border-y border-rule py-5">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h2 id="comparative-architecture-heading" className="font-serif text-2xl">Comparative molecular architecture</h2>
        <Link href="/molecular-atlas" prefetch={false} className={`inline-flex min-h-11 items-center text-sm ${sourceLink}`}>Molecular atlas</Link>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        Each schematic uses its own residue scale; use the displayed counts to compare lengths. Dashed links are cited disulfides, solid reference lines are cited cyclic links, and raised dots mark cited residues or modifications. Neither schematic shows a 3D conformation. An unmarked feature is not evidence of absence.
      </p>
      <MolecularRelationships recordSlug={first.slug} pairSlug={second.slug} />
      <div className="mt-4 grid items-stretch gap-4 md:grid-cols-2">
        <ArchitectureColumn record={first} architecture={comparison.first} />
        <ArchitectureColumn record={second} architecture={comparison.second} />
      </div>
      {comparison.alignment ? <DifferenceTable alignment={comparison.alignment} first={first} second={second} /> :
        <p className="mt-4 text-sm text-muted">These filed structures can be compared side by side. {comparison.first.provenance?.basis.kind === "cyclic_sequence" || comparison.second.provenance?.basis.kind === "cyclic_sequence" ? "No linear token alignment is reported for a head-to-tail cyclic backbone: ring starting positions are conventional, not free termini." : "No token alignment is reported in this panel because a common catalog class alone does not establish a comparable backbone family."}</p>}
    </section>
  );
}
