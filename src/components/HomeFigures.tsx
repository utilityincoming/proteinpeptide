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
  reference: "var(--reference)",
  clinical: "var(--reference)",
  preclinical: "#50647a",
  third_party: "#50647a",
  vendor_reported: "#8a5a1a",
  community: "#8a5a1a",
};

const BACKBONE = ["N", "Cα", "C", "N", "Cα", "C", "N", "Cα", "C"] as const;
const atoms = BACKBONE.map((kind, index) => ({
  kind,
  x: 38 + index * 56,
  y: index % 2 === 0 ? 132 : 74,
}));

export function PeptideBackbone() {
  return (
    <figure id="tripeptide" className="scroll-mt-24 overflow-hidden rounded-2xl border border-rule bg-paper-raised text-ink-soft shadow-[0_18px_40px_-25px_#344d71]">
      <figcaption className="border-b border-rule px-4 py-4 sm:px-6">
        <h2 className="font-serif text-xl text-ink">Tripeptide backbone</h2>
        <p className="mt-1 font-sans text-sm">Three residues linked by two peptide bonds</p>
      </figcaption>
      <div className="backbone-grid bg-nitrogen-wash/40 px-2 py-4 sm:px-4">
        <svg
          viewBox="0 0 523 218"
          role="img"
          aria-labelledby="backbone-title backbone-desc"
          className="h-auto w-full"
        >
          <title id="backbone-title">A tripeptide backbone</title>
          <desc id="backbone-desc">
            Three repeating units of nitrogen, alpha carbon, and carbonyl carbon.
            Each carbonyl carbon is double bonded to oxygen. Two thick blue peptide
            bonds join the three residues. R denotes an unspecified side chain.
          </desc>
          <defs>
            <radialGradient id="nitrogen-node" cx="35%" cy="25%" r="75%">
              <stop stopColor="#e2efff" />
              <stop offset="1" stopColor="#93bdf8" />
            </radialGradient>
            <radialGradient id="oxygen-node" cx="35%" cy="25%" r="75%">
              <stop stopColor="#dbf6eb" />
              <stop offset="1" stopColor="#8ed2be" />
            </radialGradient>
          </defs>

          {atoms.slice(0, -1).map(({ kind, x, y }, index) => {
            const next = atoms[index + 1];
            const peptideBond = kind === "C";
            return (
              <line
                key={x}
                x1={x}
                y1={y}
                x2={next.x}
                y2={next.y}
                stroke={peptideBond ? "#194fb3" : "#526981"}
                strokeWidth={peptideBond ? 5.5 : 2}
              />
            );
          })}

          <g fontFamily="inherit" fontSize="19" fontWeight="700" textAnchor="middle" dominantBaseline="central">
            {atoms.map(({ kind, x, y }) => {
              const branchY = y === 132 ? 177 : 29;
              return (
                <g key={x}>
                  {kind === "Cα" && (
                    <>
                      <path d={`M${x} ${y} V${branchY}`} stroke="#526981" strokeWidth="2" />
                      <circle cx={x} cy={branchY} r="14" fill="#f5f8fc" stroke="#526981" strokeDasharray="3 3" />
                      <text x={x} y={branchY} fill="#354963">R</text>
                    </>
                  )}
                  {kind === "C" && (
                    <>
                      <path d={`M${x - 3} ${y} V${branchY} M${x + 3} ${y} V${branchY}`} stroke="#176354" strokeWidth="1.8" />
                      <circle cx={x} cy={branchY} r="14" fill="url(#oxygen-node)" />
                      <text x={x} y={branchY} fill="#101d32">O</text>
                    </>
                  )}
                  <circle
                    cx={x}
                    cy={y}
                    r="18"
                    fill={kind === "N" ? "url(#nitrogen-node)" : "#ffffff"}
                    stroke={kind === "N" ? "#e2efff" : "#526981"}
                    strokeWidth="1.5"
                  />
                  <text x={x} y={y} fill={kind === "N" ? "#101d32" : "#101d32"}>{kind}</text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 border-t border-rule px-4 py-4 font-sans text-sm sm:px-6">
        <li className="flex items-center gap-2">
          <span aria-hidden className="size-2.5 rounded-full border border-nitrogen bg-[#93bdf8]" />
          Nitrogen
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden className="size-2.5 rounded-full border border-[#526981]" />
          Carbon
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden className="size-2.5 rounded-full border border-reference bg-[#8ed2be]" />
          Oxygen
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden className="h-1 w-4 rounded-full bg-[#194fb3]" />
          Peptide bond
        </li>
        <li>R = side chain</li>
      </ul>
    </figure>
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
          <li key={tier} className="grid grid-cols-[5rem_1fr] items-center gap-3">
            <span className="font-sans text-sm font-medium text-ink">{TIER_META[tier].short}</span>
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
    <figure className="rounded-xl border border-rule bg-paper-raised p-4 sm:p-6">
      <figcaption className="font-serif text-xl text-ink">
        Provenance and source date
      </figcaption>
      <svg
        viewBox="0 0 360 164"
        role="img"
        aria-labelledby="axes-title axes-desc"
        className="mt-3 h-auto w-full max-w-lg"
      >
        <title id="axes-title">Two examples of provenance and source date</title>
        <desc id="axes-desc">
          A 2019 clinical claim sits higher on the provenance axis than a 2024
          community claim. Each point aligns with its date on the horizontal axis.
        </desc>
        <g fill="var(--muted)" fontFamily="inherit" fontSize="13">
          <text x="16" y="16">Stronger provenance</text>
          <text x="70" y="144" textAnchor="middle">2019</text>
          <text x="263" y="144" textAnchor="middle">2024</text>
          <text x="344" y="160" textAnchor="end">Source date</text>
        </g>
        <path d="M16 24 V124 H344" fill="none" stroke="var(--muted)" />
        <path d="M16 48 H70 V124 M16 96 H263 V124" fill="none" stroke="var(--muted)" strokeDasharray="3 4" />
        <circle cx="70" cy="48" r="6" fill={INK.clinical} />
        <circle cx="263" cy="96" r="6" fill={INK.community} />
        <g fill="var(--ink)" fontFamily="inherit" fontSize="15" fontWeight="600">
          <text x="83" y="53">Clinical</text>
          <text x="263" y="83" textAnchor="middle">Community</text>
        </g>
      </svg>
      <p className="mt-2 font-sans text-sm leading-relaxed text-ink-soft">
        A newer source keeps its provenance tier.
      </p>
    </figure>
  );
}

export function KindMark({ kind }: { kind: SubstanceKind }) {
  if (kind === "protein") {
    return (
      <svg viewBox="0 0 16 16" aria-hidden className="inline-block h-3.5 w-3.5 shrink-0">
        <rect x="1.5" y="1.5" width="13" height="13" fill="none" stroke="var(--ink)" strokeWidth="1.25" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 16" aria-hidden className="inline-block h-3.5 w-6 shrink-0">
      <circle cx="4" cy="8" r="2.25" fill="var(--nitrogen)" />
      <circle cx="14" cy="8" r="2.25" fill="var(--ink)" />
      <circle cx="24" cy="8" r="2.25" fill="var(--nitrogen)" />
      <line x1="6.2" y1="8" x2="11.8" y2="8" stroke="var(--ink)" strokeWidth="1" />
      <line x1="16.2" y1="8" x2="21.8" y2="8" stroke="var(--ink)" strokeWidth="1" />
    </svg>
  );
}
