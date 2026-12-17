import { citedClaims, type Compound } from "@/lib/compound";
import { molecularData } from "@/lib/molecular-data";
import { Diagram } from "./Diagram";

export function LengthTracks({ records }: { records: Compound[] }) {
  const rows = records.map((record) => ({
    name: record.name,
    count: molecularData(record).count,
  }));
  const max = Math.max(1, ...rows.map((r) => r.count ?? 0));
  const labels = rows.map(
    (r) =>
      `${r.name} · ${r.count === undefined ? "Count unavailable" : r.count + " residues"}`,
  );
  return (
    <Diagram
      title="Residue counts on a common scale"
      description={labels.join(". ")}
      height={rows.length * 44}
    >
      {rows.map(({ name, count }, i) => (
        <g key={name} transform={`translate(2 ${44 * i})`}>
          <text y="15">{labels[i]}</text>
          {count !== undefined && (
            <rect
              y="23"
              width={(294 * count) / max}
              height="9"
              rx="2"
              className={i === 0 ? "fill-nitrogen" : "fill-reference"}
            />
          )}
        </g>
      ))}
    </Diagram>
  );
}

export function notedFeatures(compound: Compound) {
  const record = molecularData(compound);
  const features: string[] = [];
  if (record.notation?.startsWith("Ac-"))
    features.push("N-terminal acetyl group");
  if (record.notation?.includes("Cyclo[") || citedClaims(compound).some(c =>
    c.tier === "reference" && !c.placeholder && /\bcyclic (?:peptide|octapeptide)\b/i.test(c.text))) features.push("Cyclic peptide");
  for (const match of record.notation?.matchAll(
    /D-(?:2-methyl-Trp|2-Nal|Trp|Phe|Ala)/g,
  ) ?? [])
    features.push(match[0]);
  if (
    citedClaims(compound).some(
      (c) => !c.placeholder && c.id === "pegfilgrastim-identity",
    )
  )
    features.push("Polyethylene glycol conjugate");
  return [...new Set(features)];
}

export function Features({ record }: { record: Compound }) {
  return notedFeatures(record).map((feature) => (
    <span
      key={feature}
      className="mr-2 inline-block rounded border border-dashed border-reference px-2 py-1 text-reference"
    >
      {feature}
    </span>
  ));
}

export function ResidueTrack({
  sequence,
  other,
  label,
  bridge,
}: {
  sequence: string[];
  other?: string[];
  label: string;
  bridge?: [number, number];
}) {
  const longest = Math.max(...[...sequence, ...(other ?? [])].map(r => r.length));
  const columns = longest > 5 ? 3 : longest > 3 ? 5 : longest > 1 ? 7 : 10;
  const step = 300 / columns;
  const rows = Math.ceil(sequence.length / columns);
  const top = bridge ? 28 : 4;
  return (
    <Diagram
      title={label}
      description={`${sequence.join(", ")} in sequence order. ${other ? "Double outlines mark identical residues at the same position." : ""}`}
      height={top + rows * 55}
    >
      {bridge && bridge[1] <= columns && (
        <path
          d={`M${(bridge[0] - 0.5) * step} 28 v-12 q0 -10 10 -10 H${(bridge[1] - 0.5) * step - 10} q10 0 10 10 v12`}
          fill="none"
          className="stroke-reference"
          strokeWidth="2"
          strokeDasharray="5 2"
        />
      )}
      {Array.from(sequence, (residue, i) => {
        const equal = other?.[i] === residue;
        return (
          <g
            key={i}
            transform={`translate(${(i % columns) * step + 1} ${top + Math.floor(i / columns) * 55})`}
          >
            <title>{`${label} · ${i + 1} · ${residue}`}</title>
            <rect
              x="1"
              y="1"
              width={step - 4}
              height="26"
              rx="3"
              fill="var(--nitrogen-wash)"
              stroke="var(--nitrogen)"
              strokeWidth="1.5"
            />
            {equal && (
              <rect
                x="4"
                y="4"
                width={step - 10}
                height="20"
                rx="2"
                fill="none"
                className="stroke-reference"
              />
            )}
            <text
              x={(step - 2) / 2}
              y="19"
              textAnchor="middle"
              fontSize={residue.length > 9 ? 12 : 14}
              className="font-mono"
            >
              {residue}
            </text>
            {(i === 0 || (i + 1) % 5 === 0 || i === sequence.length - 1) && (
              <text x={(step - 2) / 2} y="43" textAnchor="middle">
                {i + 1}
              </text>
            )}
          </g>
        );
      })}
    </Diagram>
  );
}
