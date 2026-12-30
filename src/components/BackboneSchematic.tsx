import type { architectureFor } from "@/lib/molecular-architecture";
import { Diagram } from "./Diagram";
import { backboneLayout } from "@/lib/backbone-layout";

type Architecture = Pick<NonNullable<ReturnType<typeof architectureFor>>, "tracks" | "features">;

type SchematicProps = { name: string; architecture: Architecture; drawingId?: string };

const cyclicHeight = 172;
const isCyclic = ({ features }: Architecture) =>
  features.some(f => f.kind === "ring" && f.closure === "backbone");

// Reference the detailed diagram on this page so both views share every annotation.
export function BackbonePreview({ architecture, drawingId }: { architecture: Architecture; drawingId: string }) {
  const height = isCyclic(architecture) ? cyclicHeight : backboneLayout(architecture).height;
  const count = architecture.tracks.reduce((sum, track) => sum + track.residues.length, 0);
  return (
    <a href="#architecture" className="group backbone-grid block min-w-0 rounded-xl border border-rule bg-paper-raised px-4 py-3 hover:border-nitrogen">
      <span className="flex flex-wrap items-center justify-between gap-1 text-sm">
        <span className="font-semibold text-ink">Backbone schematic</span>
        <span className="tabular-nums text-ink-soft">{count} positions</span>
      </span>
      <svg aria-hidden="true" viewBox={`0 0 300 ${height}`} fontSize="14"
        className="mx-auto my-2 block max-h-40 w-full max-w-80 fill-current text-ink">
        <use href={`#${drawingId}`} />
      </svg>
      <span className="flex items-center justify-between text-sm font-semibold text-nitrogen group-hover:underline">
        View structure and sources
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M8 2v12m-5-5 5 5 5-5" />
        </svg>
      </span>
    </a>
  );
}

/** Closed-backbone topology, not a conformation or a free-ended sequence. */
function CyclicBackbone({ name, architecture, drawingId }: SchematicProps) {
  const track = architecture.tracks[0];
  const total = track.residues.length;
  const polar = (index: number, radius: number) => {
    const angle = -Math.PI / 2 + index * (2 * Math.PI / total);
    return { x: 155 + radius * Math.cos(angle), y: 86 + radius * Math.sin(angle) };
  };
  const description = `${total} cyclic backbone positions. ${architecture.features.map(feature => feature.label).join(". ")}. No free N- or C-terminus. Schematic topology, not a three-dimensional structure.`;
  return (
    <Diagram drawingId={drawingId} title={name + " · backbone architecture"} description={description} height={cyclicHeight}>
      <g data-backbone-topology="head-to-tail">
        {track.residues.map((_, index) => {
          const a = polar(index, 49), b = polar((index + 1) % total, 49);
          const closing = index === total - 1;
          return <line key={index} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
            data-backbone-closure={closing ? "true" : undefined}
            className={closing ? "stroke-reference" : "stroke-nitrogen"} strokeWidth={closing ? 3 : 2}>
            {closing && <title>{`Head-to-tail peptide ring · positions ${total}–1`}</title>}
          </line>;
        })}
        {track.residues.map((residue, index) => {
          const p = polar(index, 49), number = polar(index, 33);
          const feature = architecture.features.find(f => f.kind === "marker" && f.at[0] === 0 && f.at[1] === index + 1);
          const outer = polar(index, 67);
          return (
            <g key={index}>
              <circle cx={p.x} cy={p.y} r="4" className="fill-nitrogen"><title>{`${track.name} · ${index + 1} · ${residue}`}</title></circle>
              <text x={number.x} y={number.y + 3} fontSize="12" textAnchor="middle">{index + 1}</text>
              {feature && <g className="stroke-reference" strokeWidth="2">
                <title>{feature.label}</title>
                <line x1={p.x} y1={p.y} x2={outer.x} y2={outer.y} />
                <circle cx={outer.x} cy={outer.y} r="3" className="fill-reference" />
              </g>}
            </g>
          );
        })}
      </g>
    </Diagram>
  );
}

/** Shared source-position renderer for the monograph and atlas. */
export function BackboneSchematic({ name, architecture, drawingId }: SchematicProps) {
  const { tracks, features } = architecture;
  if (isCyclic(architecture)) return <CyclicBackbone drawingId={drawingId} name={name} architecture={architecture} />;
  const { rows, point, arcTop, height } = backboneLayout(architecture);
  const description = [
    ...tracks.map(track => track.name + ": " + track.residues.length + " residues"),
    ...features.map(feature => feature.label),
    "Schematic of backbone positions, not a three-dimensional structure.",
  ].join(". ");
  return (
    <Diagram drawingId={drawingId} title={name + " · backbone architecture"} description={description} height={height}>
      {tracks.map((track, chain) => {
        const a = point([chain, 1]);
        const b = point([chain, track.residues.length]);
        const row = rows[chain];
        return (
          <g key={track.name} data-backbone-track={track.name}>
            <text x="24" y={row.labelY} fontSize="12" className="fill-muted">{tracks.length > 1 ? track.name : track.residues.length > 60 ? "Backbone positions" : "Sequence positions"}</text>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="stroke-nitrogen" strokeWidth="2" />
            {track.residues.length <= 60 && track.residues.map((residue, index) => {
              const p = point([chain, index + 1]);
              return (
                <circle key={index} cx={p.x} cy={p.y} r={track.residues.length <= 15 ? 3.5 : 1.7} className="fill-nitrogen">
                  <title>{`${track.name} · ${index + 1} · ${residue}`}</title>
                </circle>
              );
            })}
            {row.ticks.map(position => {
              const p = point([chain, position]);
              return <g key={position}>
                <line x1={p.x} x2={p.x} y1={p.y} y2={p.y + 6} className="stroke-nitrogen" strokeWidth="1.5" />
                {!row.compact && <text data-backbone-tick={position} x={p.x} y={p.y + 21} fontSize="12" textAnchor="middle" className="font-mono">{position}</text>}
              </g>;
            })}
            {row.compact && <text x={a.x} y={a.y + 21} fontSize="12" className="font-mono">1–{track.residues.length}</text>}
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
        if (feature.kind === "conjugate") {
          const p = point(feature.at);
          return (
            <g key={feature.label} data-backbone-conjugate="disulfide">
              <title>{feature.label}</title>
              <line x1={p.x} y1={p.y} x2={p.x + 38} y2={p.y - 35} className="stroke-reference" strokeWidth="2" strokeDasharray="4 2" />
              <circle cx={p.x + 38} cy={p.y - 35} r="4" className="fill-reference" />
              <text x={p.x + 46} y={p.y - 32} fontSize="10" className="fill-muted">{feature.attached}</text>
            </g>
          );
        }
        const a = point(feature.from), b = point(feature.to);
        const top = arcTop(index, feature.from[0]);
        const d = feature.from[0] === feature.to[0]
          ? `M${a.x} ${a.y} Q${a.x} ${top} ${(a.x + b.x) / 2} ${top} T${b.x} ${b.y}`
          : `M${a.x} ${a.y} L${b.x} ${b.y}`;
        return (
          <g key={feature.label}>
            <title>{feature.label}</title>
            <path data-backbone-link={feature.kind} d={d} fill="none" className="stroke-reference" strokeWidth="2" strokeDasharray={feature.kind === "bond" ? "4 2" : undefined} />
            <circle cx={a.x} cy={a.y} r="3" className="fill-reference" />
            <circle cx={b.x} cy={b.y} r="3" className="fill-reference" />
          </g>
        );
      })}
    </Diagram>
  );
}
