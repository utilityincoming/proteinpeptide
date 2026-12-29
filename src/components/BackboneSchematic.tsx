import type { architectureFor } from "@/lib/molecular-architecture";
import { Diagram } from "./Diagram";

type Architecture = NonNullable<ReturnType<typeof architectureFor>>;

/** Closed-backbone topology, not a conformation or a free-ended sequence. */
function CyclicBackbone({ name, architecture }: { name: string; architecture: Architecture }) {
  const track = architecture.tracks[0];
  const total = track.residues.length;
  const polar = (index: number, radius: number) => {
    const angle = -Math.PI / 2 + index * (2 * Math.PI / total);
    return { x: 155 + radius * Math.cos(angle), y: 86 + radius * Math.sin(angle) };
  };
  const description = `${total} cyclic backbone positions. ${architecture.features.map(feature => feature.label).join(". ")}. No free N- or C-terminus. Schematic topology, not a three-dimensional structure.`;
  return (
    <Diagram title={name + " · backbone architecture"} description={description} height={172}>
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
              <text x={number.x} y={number.y + 3} fontSize="10" textAnchor="middle">{index + 1}</text>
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
export function BackboneSchematic({ name, architecture }: { name: string; architecture: Architecture }) {
  const { tracks, features } = architecture;
  if (features.some(f => f.kind === "ring" && f.closure === "backbone")) return <CyclicBackbone name={name} architecture={architecture} />;
  const maxLength = Math.max(...tracks.map(track => track.residues.length));
  // Non-overlapping intervals can reuse a lane. Allocate enough headroom
  // for every cited intrachain arc, rather than clipping long-protein links.
  const lanes = new Map<number, number>();
  const occupied: { chain: number; start: number; end: number }[][] = [];
  features.forEach((feature, index) => {
    if ((feature.kind !== "bond" && feature.kind !== "ring") || feature.from[0] !== feature.to[0]) return;
    const chain = feature.from[0];
    const start = Math.min(feature.from[1], feature.to[1]);
    const end = Math.max(feature.from[1], feature.to[1]);
    let lane = occupied.findIndex(intervals => intervals.every(interval =>
      interval.chain !== chain || interval.end < start || interval.start > end));
    if (lane === -1) { lane = occupied.length; occupied.push([]); }
    occupied[lane].push({ chain, start, end });
    lanes.set(index, lane);
  });
  const headroom = Math.max(0, 14 + 11 * Math.max(0, occupied.length - 1) + 12 - 65);
  const point = ([chain, residue]: readonly [number, number]) => ({
    x: 27 + 256 * (residue - 1) / Math.max(1, maxLength - 1),
    y: 65 + headroom + chain * 76,
  });
  const description = [
    ...tracks.map(track => track.name + ": " + track.residues.length + " residues"),
    ...features.map(feature => feature.label),
    "Schematic of backbone positions, not a three-dimensional structure.",
  ].join(". ");
  return (
    <Diagram title={name + " · backbone architecture"} description={description} height={(tracks.length === 1 ? 100 : 176) + headroom}>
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
                  <title>{`${track.name} · ${index + 1} · ${residue}`}</title>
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
        const top = Math.min(a.y, b.y) - 14 - (lanes.get(index) ?? 0) * 11;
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
