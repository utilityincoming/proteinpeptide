import {
  CLASS_META,
  EVIDENCE_TIERS,
  TIER_META,
  citedClaims,
  type Compound,
} from "@/lib/compound";
import { getCompound } from "@/lib/catalog";
import { evidenceDate } from "@/lib/evidence-copy";
import { molecularData } from "@/lib/molecular-data";
import { Diagram, Figure } from "./Diagram";
import { SourceNote } from "./SourceNote";

function LengthTracks({ records }: { records: Compound[] }) {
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
              fill={i === 0 ? "var(--nitrogen)" : "var(--reference)"}
            />
          )}
        </g>
      ))}
    </Diagram>
  );
}

function notedFeatures(compound: Compound) {
  const record = molecularData(compound);
  const features: string[] = [];
  if (record.notation?.startsWith("Ac-"))
    features.push("N-terminal acetyl group");
  if (record.notation?.includes("Cyclo[") || citedClaims(compound).some(c =>
    c.tier === "reference" && !c.placeholder && /\bcyclic (?:peptide|octapeptide)\b/i.test(c.text))) features.push("Cyclic peptide");
  for (const token of record.tokens ?? []) {
    if (token.startsWith("D-")) features.push(token);
  }
  if (
    citedClaims(compound).some(
      (c) => !c.placeholder && c.id === "pegfilgrastim-identity",
    )
  )
    features.push("Polyethylene glycol conjugate");
  return [...new Set(features)];
}

function Features({ record }: { record: Compound }) {
  return notedFeatures(record).map((feature) => (
    <span
      key={feature}
      className="mr-2 inline-block rounded border border-dashed border-reference px-2 py-1 text-reference"
    >
      {feature}
    </span>
  ));
}

function ResidueTrack({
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
          stroke="var(--reference)"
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
                stroke="var(--reference)"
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

export function CompoundSequenceDiagram({ compound }: { compound: Compound }) {
  const { chains, tokens, notation, countSource, sequenceSource } =
    molecularData(compound);
  const benchmarks = ["oxytocin", "insulin", "hgh"]
    .map(getCompound)
    .filter((c): c is Compound => !!c && c.slug !== compound.slug);
  const ring = notation?.startsWith("Cyclo[") && notation.endsWith("]");
  const short = tokens && tokens.length < 60;
  return (
    <Figure title={compound.name + " · molecular structure"}>
      <p>{CLASS_META[compound.molecularClass].label}</p>
      {short ? (
        <>
          {ring ? <p>Cyclic backbone · positions follow registry order.</p> : <p>
            {notation?.startsWith("H-") ? "H₂N–" : "N-terminus"} →{" "}
            {notation?.endsWith("-OH")
              ? "–COOH"
              : notation?.endsWith("-NH2")
                ? "–NH₂"
                : "C-terminus"}
          </p>}
          <ResidueTrack
            label={compound.name}
            sequence={tokens}
            bridge={compound.slug === "oxytocin" ? [1, 6] : undefined}
          />
          {!ring && notation?.includes("Cyclo[") && (
            <Diagram
              title="Filed cyclic segment"
              description={notation}
              height={58}
            >
              <path
                d="M18 31 Q18 8 40 8 H256 Q278 8 278 31"
                stroke="var(--reference)"
                strokeWidth="2"
                strokeDasharray="5 2"
                fill="none"
              />
              <text x="8" y="50">
                {notation.split("Cyclo[")[1].split("]")[0]}
              </text>
            </Diagram>
          )}
          {compound.slug === "oxytocin" && <p>Dashed bridge · Cys1–Cys6.</p>}
        </>
      ) : chains.length ? (
        <Diagram
          title="Reference chain lengths"
          description={chains
            .map((c) => c.name + ", " + c.sequence.length + " residues")
            .join(". ")}
          height={chains.length * 62 + 8}
        >
          {chains.map((c, i) => (
            <g key={c.name} transform={`translate(2 ${62 * i})`}>
              <text y={i ? 60 : 18}>
                {c.name} · {c.sequence.length} residues
              </text>
              <rect
                y="32"
                height="10"
                width={
                  (290 * c.sequence.length) /
                  Math.max(...chains.map((x) => x.sequence.length))
                }
                fill={i ? "var(--reference)" : "var(--nitrogen)"}
              />
            </g>
          ))}
          {compound.slug === "insulin" && (
            <g
              fill="none"
              stroke="var(--ink)"
              strokeDasharray="3 2"
              strokeWidth="2"
            >
              <path d="M65 42 V94 M191 42 L181 94 M55 32 Q55 22 70 22 H89 Q103 22 103 32" />
            </g>
          )}
        </Diagram>
      ) : (
        <>
          <p>Residue count and reference lengths</p>
          <LengthTracks records={[compound, ...benchmarks]} />
          {notation && <p className="break-words font-mono">{notation}</p>}
        </>
      )}
      {compound.slug === "insulin" && (
        <p>Disulfide bridges · A6–A11, A7–B7 and A20–B19.</p>
      )}
      <Features record={compound} />
      {(sequenceSource ?? countSource) && (
        <SourceNote source={(sequenceSource ?? countSource)!} />
      )}
    </Figure>
  );
}

export function ComparisonVisualDiff({
  first,
  second,
}: {
  first: Compound;
  second: Compound;
}) {
  const a = molecularData(first),
    b = molecularData(second);
  const tracks = (data: typeof a) =>
    data.tokens
      ? [{ name: "Sequence", sequence: data.tokens }]
      : data.chains.map((c) => ({
          name: c.name,
          sequence: Array.from(c.sequence),
        }));
  const partners = tracks(b);
  return (
    <Figure title="Structure and evidence coverage">
      <LengthTracks records={[first, second]} />
      {a.count !== undefined && b.count !== undefined && (
        <p>Length difference · {Math.abs(a.count - b.count)} residues.</p>
      )}
      {[first, second].map(record => {
        const claim = citedClaims(record).find(c => c.id === record.slug + "-backbone" && !c.placeholder);
        return claim && (
          <p key={record.slug}>
            {claim.text}{" "}
            <a href={`/compounds/${record.slug}#claim-${claim.id}`} className="text-nitrogen underline">
              REF · {claim.source} {evidenceDate(claim)}
            </a>
          </p>
        );
      })}
      {tracks(a).map((chain) => {
        const partner = partners.find((c) => c.name === chain.name);
        if (!partner || Math.max(chain.sequence.length, partner.sequence.length) > 60) return null;
        return (
          <div key={chain.name} className="space-y-2">
            <label className="flex min-h-11 items-center gap-2 font-sans text-sm text-ink-soft">
              <input type="checkbox" className="sequence-zoom" />
              Enlarge {chain.name.toLowerCase()} tracks
            </label>
            <p>
              {chain.name} · double outlines mark identical residues at the same
              position in the displayed order. Matching symbols describe the backbone only.
              Terminal groups, attachments and disulfide bridges can differ.
            </p>
            {[
              { record: first, track: chain, other: partner, source: a.sequenceSource },
              { record: second, track: partner, other: chain, source: b.sequenceSource },
            ].map(({ record, track, other, source }) => (
              <div key={record.slug}>
                <p>{record.name}</p>
                {source && <SourceNote source={source} label="REF" />}
                <div className="sequence-viewport overflow-x-auto">
                  <ResidueTrack
                    label={record.name + " · " + track.name}
                    sequence={track.sequence}
                    other={other.sequence}
                  />
                </div>
                <details>
                  <summary className="cursor-pointer py-2 text-nitrogen">
                    Inspect {record.name} residue positions
                  </summary>
                  <ol className="flex flex-wrap gap-2 font-mono">
                    {Array.from(track.sequence, (aa, i) => (
                      <li key={i}>
                        {i + 1} {aa}
                      </li>
                    ))}
                  </ol>
                </details>
              </div>
            ))}
          </div>
        );
      })}
      <table className="w-full text-left">
        <caption className="mb-2 text-left">
          Filed evidence · + present, — absent
        </caption>
        <thead>
          <tr>
            <th scope="col">Tier</th>
            {[first, second].map((c) => (
              <th key={c.slug} scope="col">
                {c.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {EVIDENCE_TIERS.map((t) => (
            <tr key={t} className="border-t border-rule">
              <th scope="row">{TIER_META[t].short}</th>
              {[first, second].map((c) => (
                <td key={c.slug}>
                  {citedClaims(c).some((cl) => !cl.placeholder && cl.tier === t)
                    ? "+"
                    : "—"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {[first, second]
        .filter((c) => notedFeatures(c).length)
        .map((c) => (
          <p key={c.slug}>
            {c.name} · <Features record={c} />
          </p>
        ))}
    </Figure>
  );
}
