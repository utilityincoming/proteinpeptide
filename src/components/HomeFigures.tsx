import { EVIDENCE_TIERS, TIER_META, type EvidenceTier, type SubstanceKind } from "@/lib/compound";

const WEIGHT: Record<EvidenceTier, number> = {
  reference: 60,
  clinical: 50,
  preclinical: 40,
  third_party: 30,
  vendor_reported: 20,
  community: 10,
};

const INK: Record<EvidenceTier, string> = {
  reference: "#1f4d48",
  clinical: "#1f4d48",
  preclinical: "#5c564e",
  third_party: "#5c564e",
  vendor_reported: "#8a5a1a",
  community: "#8a5a1a",
};

/**
 * The hero molecule: a tripeptide backbone drawn as the repeating
 * N–Cα–C(=O) unit. Nitrogen atoms are the lit blue nodes; the amide (peptide)
 * bonds are the heavy links between residues. This is the complex the record
 * is named for.
 */
export function PeptideBackbone() {
  // Zig-zag backbone across the width. One residue = three atoms.
  const yHi = 44;
  const yLo = 92;
  const step = 52;
  const x0 = 24;
  // atom kinds in order: N, Ca, C, N, Ca, C, N, Ca, C, N
  const kinds = ["N", "C", "O", "N", "C", "O", "N", "C", "O", "N"] as const;
  const atoms = kinds.map((kind, i) => ({
    kind,
    x: x0 + i * step,
    y: i % 2 === 0 ? yHi : yLo,
  }));

  return (
    <svg
      viewBox="0 0 520 148"
      role="img"
      aria-labelledby="backbone-title backbone-desc"
      className="h-auto w-full"
    >
      <title id="backbone-title">A peptide backbone</title>
      <desc id="backbone-desc">
        The repeating nitrogen, alpha-carbon and carbonyl-carbon chain of a
        peptide, with the nitrogen atoms highlighted.
      </desc>

      {/* backbone bonds */}
      {atoms.slice(0, -1).map((a, i) => {
        const b = atoms[i + 1];
        const isAmide = a.kind === "O" && b.kind === "N";
        return (
          <line
            key={`bond-${i}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={isAmide ? "var(--nitrogen)" : "var(--carbon)"}
            strokeWidth={isAmide ? 3.2 : 1.9}
            strokeLinecap="round"
            className="bond-draw"
            style={{ animationDelay: `${i * 70}ms` }}
          />
        );
      })}

      {/* atoms */}
      {atoms.map((a, i) => {
        if (a.kind === "N") {
          return (
            <g key={`atom-${i}`}>
              <circle cx={a.x} cy={a.y} r="11" fill="var(--nitrogen)" />
              <circle cx={a.x} cy={a.y} r="11" fill="none" stroke="var(--nitrogen)" strokeWidth="1" opacity="0.25">
                <animate attributeName="r" values="11;17;11" dur="3.4s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.3;0;0.3" dur="3.4s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
              </circle>
              <text x={a.x} y={a.y + 4} textAnchor="middle" fontSize="11" fontFamily="sans-serif" fontWeight="700" fill="#fff">
                N
              </text>
            </g>
          );
        }
        if (a.kind === "C") {
          // alpha carbon with an R-group stub
          return (
            <g key={`atom-${i}`}>
              <line x1={a.x} y1={a.y} x2={a.x} y2={a.y + (a.y === yHi ? -18 : 18)} stroke="var(--muted)" strokeWidth="1.5" />
              <circle cx={a.x} cy={a.y + (a.y === yHi ? -18 : 18)} r="3" fill="var(--muted)" />
              <circle cx={a.x} cy={a.y} r="8.5" fill="var(--paper-raised)" stroke="var(--carbon)" strokeWidth="1.8" />
            </g>
          );
        }
        // carbonyl carbon with a double bond to O
        return (
          <g key={`atom-${i}`}>
            <line x1={a.x - 2.4} y1={a.y} x2={a.x - 2.4} y2={a.y + (a.y === yHi ? -17 : 17)} stroke="var(--reference)" strokeWidth="1.5" />
            <line x1={a.x + 2.4} y1={a.y} x2={a.x + 2.4} y2={a.y + (a.y === yHi ? -17 : 17)} stroke="var(--reference)" strokeWidth="1.5" />
            <circle cx={a.x} cy={a.y + (a.y === yHi ? -20 : 20)} r="6.5" fill="var(--reference)" />
            <text x={a.x} y={a.y + (a.y === yHi ? -16.5 : 23.5)} textAnchor="middle" fontSize="8.5" fontFamily="sans-serif" fontWeight="700" fill="#fff">
              O
            </text>
            <circle cx={a.x} cy={a.y} r="8.5" fill="var(--paper-raised)" stroke="var(--carbon)" strokeWidth="1.8" />
          </g>
        );
      })}
    </svg>
  );
}

export function TierScale() {
  return (
    <figure>
      <figcaption className="font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-muted uppercase">
        Provenance, strongest at the top
      </figcaption>
      <ol className="mt-4 space-y-2.5">
        {EVIDENCE_TIERS.map((tier) => (
          <li key={tier} className="grid grid-cols-[4.5rem_1fr] items-center gap-3">
            <span className="font-sans text-xs font-medium text-ink">{TIER_META[tier].short}</span>
            <span className="block h-2.5 rounded-full bg-rule/60">
              <span
                className="block h-2.5 rounded-full"
                style={{
                  width: `${(WEIGHT[tier] / 60) * 100}%`,
                  background: INK[tier],
                }}
              />
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-3 font-sans text-xs leading-relaxed text-muted">
        Bar length is the tier weight from the evidence schema. It is not a
        measure of how true a sentence is.
      </p>
    </figure>
  );
}

export function AxesFigure() {
  return (
    <figure className="overflow-hidden rounded-lg border border-rule bg-paper-raised px-4 py-4">
      <figcaption className="font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-muted uppercase">
        Two marks, not one
      </figcaption>
      <svg
        viewBox="0 0 360 168"
        role="img"
        aria-labelledby="axes-title axes-desc"
        className="mt-3 h-auto w-full"
      >
        <title id="axes-title">Provenance against source date</title>
        <desc id="axes-desc">
          A 2019 clinical claim sits higher than a 2024 community claim. The
          later date does not raise the community claim.
        </desc>
        <line x1="36" y1="20" x2="36" y2="132" stroke="#1c1915" strokeWidth="1" />
        <line x1="36" y1="132" x2="340" y2="132" stroke="#1c1915" strokeWidth="1" />
        <text x="8" y="16" fill="#6e655c" fontSize="10" fontFamily="sans-serif">
          stronger
        </text>
        <text x="300" y="150" fill="#6e655c" fontSize="10" fontFamily="sans-serif">
          later
        </text>
        <text x="40" y="150" fill="#6e655c" fontSize="10" fontFamily="sans-serif">
          2019
        </text>
        <text x="250" y="150" fill="#6e655c" fontSize="10" fontFamily="sans-serif">
          2024
        </text>
        <line x1="92" y1="48" x2="268" y2="108" stroke="#c9bfae" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="92" cy="48" r="6" fill="#1f4d48" />
        <text x="104" y="52" fill="#1c1915" fontSize="12" fontFamily="sans-serif">
          Clinical, 2019
        </text>
        <circle cx="268" cy="108" r="6" fill="#8a5a1a" />
        <text x="188" y="104" fill="#1c1915" fontSize="12" fontFamily="sans-serif">
          Community, 2024
        </text>
      </svg>
      <p className="font-sans text-sm leading-relaxed text-ink-soft">
        The vertical place is provenance. The horizontal place is the source
        date. A newer note does not climb the scale.
      </p>
    </figure>
  );
}

export function KindMark({ kind }: { kind: SubstanceKind }) {
  if (kind === "protein") {
    return (
      <svg viewBox="0 0 16 16" aria-hidden className="inline-block h-3.5 w-3.5 shrink-0">
        <rect x="1.5" y="1.5" width="13" height="13" fill="none" stroke="#1c1915" strokeWidth="1.25" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 16" aria-hidden className="inline-block h-3.5 w-6 shrink-0">
      <circle cx="4" cy="8" r="2.25" fill="var(--nitrogen)" />
      <circle cx="14" cy="8" r="2.25" fill="#1c1915" />
      <circle cx="24" cy="8" r="2.25" fill="var(--nitrogen)" />
      <line x1="6.2" y1="8" x2="11.8" y2="8" stroke="#1c1915" strokeWidth="1" />
      <line x1="16.2" y1="8" x2="21.8" y2="8" stroke="#1c1915" strokeWidth="1" />
    </svg>
  );
}
