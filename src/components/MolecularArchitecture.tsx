import type { Compound } from "@/lib/compound";
import { architectureFor } from "@/lib/molecular-architecture";
import { Diagram } from "./Diagram";

export function MolecularArchitecture({ compound }: { compound: Compound }) {
  const architecture = architectureFor(compound);
  if (!architecture) return null;
  const { tracks, molecular, features, sequenceClaim, massClaim, numbering, cohort } = architecture;
  const maxLength = Math.max(...tracks.map(track => track.residues.length));
  const point = ([chain, residue]: readonly [number, number]) => ({
    x: 27 + 256 * (residue - 1) / Math.max(1, maxLength - 1),
    y: 65 + chain * 76,
  });
  const description = [
    ...tracks.map(track => track.name + ": " + track.residues.length + " residues"),
    ...features.map(feature => feature.label),
    "Schematic of backbone positions, not a three-dimensional structure.",
  ].join(". ");
  const claimLink = "text-nitrogen underline underline-offset-4";
  return (
    <figure data-molecular-architecture={compound.slug} data-architecture-pilot={cohort === "pilot" ? compound.slug : undefined} data-architecture-expansion={cohort === "expansion" ? compound.slug : undefined} className="mt-4 border-y border-rule py-4">
      <figcaption className="font-semibold text-ink">Molecular architecture</figcaption>
      <p className="mt-1 text-sm text-ink-soft">{numbering}</p>
      <div className="mt-3 rounded-lg border border-rule bg-paper p-3">
        <Diagram title={compound.name + " · backbone architecture"} description={description} height={tracks.length === 1 ? 100 : 176}>
          {tracks.map((track, chain) => {
            const a = point([chain, 1]);
            const b = point([chain, track.residues.length]);
            return (
              <g key={track.name}>
                <text x="5" y={a.y + 4} fontSize="10" className="fill-muted">
                  {tracks.length > 1 ? track.name.replace("Chain ", "") : "N"}
                </text>
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="stroke-nitrogen" strokeWidth="2" />
                {track.residues.map((residue, index) => {
                  if (track.residues.length > 60 && index !== 0 && index !== track.residues.length - 1 && (index + 1) % 10 !== 0) return null;
                  const p = point([chain, index + 1]);
                  return (
                    <circle key={index} cx={p.x} cy={p.y} r={track.residues.length <= 15 ? 3.5 : 1.7} className="fill-nitrogen">
                      <title>{track.name} · {index + 1} · {residue}</title>
                    </circle>
                  );
                })}
                <text x={a.x} y={a.y + 18} fontSize="10" textAnchor="middle">1</text>
                <text x={b.x} y={b.y + 18} fontSize="10" textAnchor="middle">{track.residues.length}</text>
              </g>
            );
          })}
          {features.map((feature, index) => {
            if (feature.kind === "note") return null;
            if (feature.kind === "marker") {
              const p = point(feature.at);
              return (
                <g key={feature.label} className="stroke-reference" strokeWidth="2">
                  <title>{feature.label}</title>
                  <line x1={p.x} y1={p.y - 4} x2={p.x} y2={p.y - 16} />
                  <circle cx={p.x} cy={p.y - 19} r="3" className="fill-reference" />
                </g>
              );
            }
            const a = point(feature.from), b = point(feature.to);
            const top = Math.min(a.y, b.y) - 14 - index * 11;
            const d = feature.from[0] === feature.to[0]
              ? `M${a.x} ${a.y} Q${a.x} ${top} ${(a.x + b.x) / 2} ${top} T${b.x} ${b.y}`
              : `M${a.x} ${a.y} L${b.x} ${b.y}`;
            return (
              <g key={feature.label}>
                <title>{feature.label}</title>
                <path d={d} fill="none" className="stroke-reference" strokeWidth="2" strokeDasharray={feature.kind === "bond" ? "4 2" : undefined} />
                <circle cx={a.x} cy={a.y} r="3" className="fill-reference" />
                <circle cx={b.x} cy={b.y} r="3" className="fill-reference" />
              </g>
            );
          })}
        </Diagram>
      </div>
      <p className="mt-2 text-xs text-muted">Backbone positions only; not a 3D conformation.
        {features.some(f => f.kind === "bond") && " Dashed lines denote cited disulfide links."}
        {features.some(f => f.kind === "ring") && " Solid arcs denote cited cyclic links."}
        {features.some(f => f.kind === "marker") && " Raised dots denote cited residues or modifications."}</p>
      <ul className="mt-3 space-y-2 text-sm text-ink-soft">
        {features.map(feature => (
          <li key={feature.label} data-architecture-feature={feature.kind} className="flex flex-wrap items-baseline justify-between gap-x-2">
            <span>{feature.label}</span>
            <a data-architecture-reference="feature" href={`#claim-${feature.claimId}`} className={claimLink}>REF<span className="sr-only"> · {feature.label}</span></a>
          </li>
        ))}
      </ul>
      <dl className="mt-4 grid gap-3 text-sm">
        <div>
          <dt className="text-xs font-semibold tracking-wider text-muted uppercase">Sequence reference</dt>
          <dd><a data-primary-source="" href={sequenceClaim.locator?.url ?? sequenceClaim.url} className={claimLink}>{sequenceClaim.source}</a>
            {" · "}<a data-architecture-reference="sequence" href={`#claim-${sequenceClaim.id}`} className={claimLink}>View claim</a></dd>
        </div>
        <div>
          <dt className="text-xs font-semibold tracking-wider text-muted uppercase">Cited molecular weight</dt>
          <dd className="mt-1 text-ink">
            {massClaim && molecular.weight !== undefined ? (
              <>
                <span className="font-semibold tabular-nums">{compound.slug === "hgh" ? "≈ " : ""}{molecular.weight.toLocaleString("en-US", { maximumFractionDigits: 10 })} g/mol</span>
                {" · "}<a data-primary-source="" href={massClaim.locator?.url ?? massClaim.url} className={claimLink}>{massClaim.source}</a>
                {" · "}<a data-architecture-reference="mass" href={`#claim-${massClaim.id}`} className={claimLink}>View claim</a>
              </>
            ) : "Not filed for this molecular form."}
          </dd>
        </div>
      </dl>
      {tracks.length > 0 && (
        <details data-research-disclosure="architecture_sequence" className="mt-3 text-sm">
          <summary className="min-h-11 cursor-pointer py-3 font-semibold text-nitrogen">Inspect backbone sequence by chain</summary>
          {tracks.map(track => (
            <div key={track.name} className="mt-2">
              <p className="text-muted">{track.name} · {track.residues.length} residues</p>
              <p className="mt-1 break-words font-mono text-ink [overflow-wrap:anywhere]">{track.residues.join(track.residues.some(r => r.length > 1) ? " " : "")}</p>
            </div>
          ))}
          {molecular.notation && <div className="mt-3">
            <p className="text-muted">Filed notation</p>
            <p className="mt-1 break-words font-mono text-ink [overflow-wrap:anywhere]">{molecular.notation}</p>
            {molecular.notation.includes("Aib") && <p className="mt-1 text-muted">Aib · α-aminoisobutyric acid</p>}
          </div>}
        </details>
      )}
    </figure>
  );
}
