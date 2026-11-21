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
 * Hero drawing of one tripeptide: N–Cα–C, three times.
 * The heavy blue link is the amide (peptide) bond between carbonyl carbon
 * and the next nitrogen. Carbonyl oxygen hangs off the chain. Side chains
 * are unmarked stubs, so the figure does not invent residues.
 */
export function PeptideBackbone() {
  const yHi = 46;
  const yLo = 102;
  const step = 58;
  const x0 = 32;
  const kinds = ["N", "Ca", "C", "N", "Ca", "C", "N", "Ca", "C"] as const;
  const atoms = kinds.map((kind, i) => ({
    kind,
    x: x0 + i * step,
    y: i % 2 === 0 ? yLo : yHi,
  }));

  return (
    <svg
      viewBox="0 0 528 156"
      role="img"
      aria-labelledby="backbone-title backbone-desc"
      className="h-auto w-full"
    >
      <title id="backbone-title">A tripeptide backbone</title>
      <desc id="backbone-desc">
        Three residues of nitrogen, alpha-carbon, and carbonyl carbon. Nitrogen
        is blue. The peptide bond between carbonyl carbon and the next nitrogen
        is the heavy blue link. Carbonyl oxygen is the teal node off the chain.
      </desc>

      {atoms.slice(0, -1).map((a, i) => {
        const b = atoms[i + 1];
        const amide = a.kind === "C" && b.kind === "N";
        return (
          <line
            key={`bond-${i}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={amide ? "var(--nitrogen)" : "var(--carbon)"}
            strokeWidth={amide ? 3.4 : 1.8}
            strokeLinecap="round"
          />
        );
      })}

      {atoms.map((a, i) => {
        const up = a.y === yLo;
        const dir = up ? 1 : -1;
        if (a.kind === "N") {
          return (
            <g key={`atom-${i}`}>
              <circle cx={a.x} cy={a.y} r="11" fill="var(--nitrogen)" />
              <text
                x={a.x}
                y={a.y + 4}
                textAnchor="middle"
                fontSize="12"
                fontFamily="sans-serif"
                fontWeight="700"
                fill="#f4f0e8"
              >
                N
              </text>
            </g>
          );
        }
        if (a.kind === "Ca") {
          const stub = a.y + dir * 20;
          return (
            <g key={`atom-${i}`}>
              <line
                x1={a.x}
                y1={a.y}
                x2={a.x}
                y2={stub}
                stroke="#6e655c"
                strokeWidth="1.5"
              />
              <circle cx={a.x} cy={stub} r="2.6" fill="#6e655c" />
              <circle
                cx={a.x}
                cy={a.y}
                r="8"
                fill="var(--paper-raised)"
                stroke="var(--carbon)"
                strokeWidth="1.7"
              />
            </g>
          );
        }
        const oxy = a.y + dir * 24;
        return (
          <g key={`atom-${i}`}>
            <line
              x1={a.x - 2.2}
              y1={a.y}
              x2={a.x - 2.2}
              y2={oxy + dir * -6}
              stroke="var(--reference)"
              strokeWidth="1.45"
            />
            <line
              x1={a.x + 2.2}
              y1={a.y}
              x2={a.x + 2.2}
              y2={oxy + dir * -6}
              stroke="var(--reference)"
              strokeWidth="1.45"
            />
            <circle cx={a.x} cy={oxy} r="7" fill="var(--reference)" />
            <text
              x={a.x}
              y={oxy + 3.2}
              textAnchor="middle"
              fontSize="9"
              fontFamily="sans-serif"
              fontWeight="700"
              fill="#f4f0e8"
            >
              O
            </text>
            <circle
              cx={a.x}
              cy={a.y}
              r="8"
              fill="var(--paper-raised)"
              stroke="var(--carbon)"
              strokeWidth="1.7"
            />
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
