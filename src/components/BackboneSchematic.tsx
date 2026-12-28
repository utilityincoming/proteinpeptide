import type { architectureFor } from "@/lib/molecular-architecture";
import { Diagram } from "./Diagram";

type Architecture = NonNullable<ReturnType<typeof architectureFor>>;

/** Shared source-position renderer for the monograph and atlas. */
export function BackboneSchematic({ name, architecture }: { name: string; architecture: Architecture }) {
  const { tracks, features } = architecture;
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
  return (
    <Diagram title={name + " · backbone architecture"} description={description} height={tracks.length === 1 ? 100 : 176}>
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
  );
}
