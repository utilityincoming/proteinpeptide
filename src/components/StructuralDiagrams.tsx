import { Cited } from "@/components/Cited";
import { CLASS_META, EVIDENCE_TIERS, TIER_META, citedClaims, type Compound } from "@/lib/compound";
import { getCompound } from "@/lib/catalog";
import { molecularData } from "@/lib/molecular-data";
import { Diagram, Figure } from "./Diagram";
import { SourceNote } from "./SourceNote";
import { LengthTracks, ResidueTrack, Features, notedFeatures } from "./SequenceTracks";

export function CompoundSequenceDiagram({ compound }: { compound: Compound }) {
  const { chains, tokens, notation, countSource, sequenceSource } =
    molecularData(compound);
  const benchmarks = ["oxytocin", "insulin", "hgh"]
    .map(getCompound)
    .filter((c): c is Compound => !!c && c.slug !== compound.slug);
  const short = tokens && tokens.length < 60;
  return (
    <Figure title={compound.name + " · molecular structure"}>
      <p>{CLASS_META[compound.molecularClass].label}</p>
      {short ? (
        <>
          <p>
            {notation?.startsWith("H-") ? "H₂N–" : "N-terminus"} →{" "}
            {notation?.endsWith("-OH")
              ? "–COOH"
              : notation?.endsWith("-NH2")
                ? "–NH₂"
                : "C-terminus"}
          </p>
          <ResidueTrack
            label={compound.name}
            sequence={tokens}
            bridge={compound.slug === "oxytocin" ? [1, 6] : undefined}
          />
          {notation?.includes("Cyclo[") && (
            <Diagram
              title="Filed cyclic segment"
              description={notation}
              height={58}
            >
              <path
                d="M18 31 Q18 8 40 8 H256 Q278 8 278 31"
                className="stroke-reference"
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
          title="Mature chain lengths"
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
                className={i ? "fill-reference" : "fill-nitrogen"}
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
      {tracks(a).map((chain) => {
        const partner = partners.find((c) => c.name === chain.name);
        if (!partner) return null;
        return (
          <div key={chain.name} className="space-y-2">
            <label className="flex min-h-11 items-center gap-2 text-sm text-ink-soft">
              <input type="checkbox" className="sequence-zoom" />
              Enlarge {chain.name.toLowerCase()} tracks
            </label>
            <p>
              {chain.name} · double outlines mark identical residues at the same
              position, counted from the N-terminus. The comparison covers backbone residues. Terminal groups, side-chain attachments and bridges are described separately.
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
                <Cited>{c.name}</Cited>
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
