import { EVIDENCE_TIERS, TIER_META } from "@/lib/compound";
import { Diagram, Figure } from "./Diagram";

export function EvidenceTierSpectrum() {
  return (
    <Figure title="Evidence tiers in filing order">
      <Diagram
        title="Six source types"
        description="Reference and Clinical are in a solid frame, Preclinical and Third party in a dashed frame, Vendor reported and Community in a double frame."
        height={48}
      >
        {["var(--nitrogen)", "var(--reference)", "var(--muted)"].map(
          (stroke, i) => (
            <g key={stroke}>
              <rect
                x={2 + i * 100}
                y="4"
                width="96"
                height="38"
                fill="none"
                stroke={stroke}
                strokeWidth="2"
                strokeDasharray={i === 1 ? "5 3" : undefined}
              />
              {i === 2 && (
                <rect
                  x="206"
                  y="8"
                  width="88"
                  height="30"
                  fill="none"
                  stroke={stroke}
                />
              )}
            </g>
          ),
        )}
        {EVIDENCE_TIERS.map((t, i) => (
          <text key={t} x={25 + i * 50} y="28" textAnchor="middle">
            {TIER_META[t].short}
          </text>
        ))}
      </Diagram>
      <p>
        Reference and clinical records · Experimental and independent laboratory
        records · Supplier and community reports
      </p>
    </Figure>
  );
}

const terms = [
  [
    "termini",
    "N-terminus and C-terminus",
    "Sequence notation runs from the amino end to the carboxyl end.",
    "M38 24 H225 m-10 -6 10 6 -10 6",
    "N",
    "C",
  ],
  [
    "disulfide",
    "Disulfide bridge",
    "A covalent sulfur–sulfur bond connects two cysteine side chains.",
    "M55 24 H94 M94 24 Q100 4 115 4 H151 Q166 4 173 24 H215",
    "Cys",
    "Cys",
  ],
  [
    "secondary-structure",
    "Alpha-helix and beta-sheet",
    "A helix coils around an axis. In a sheet, extended strands lie alongside one another.",
    "M10 30 Q20 0 30 21 T50 21 T70 21 T90 21 M150 13 H235 l-9 -6 M235 13 l-9 6 M235 32 H150 l9 -6 M150 32 l9 6",
    "",
    "",
  ],
  [
    "cyclization",
    "Cyclization",
    "A covalent link closes a ring within the molecule.",
    "M85 26 H145 M137 20 l8 6 -8 6 M207 26 a18 16 0 1 1 -36 0 a18 16 0 1 1 36 0",
    "Chain",
    "Ring",
  ],
  [
    "acylation",
    "Lipidation and acylation",
    "Acylation attaches an acyl group. A fatty acyl substituent adds a lipid chain to a peptide.",
    "M18 34 H240 M115 34 V21 l12 -9 12 7 12 -7 12 7 12 -7",
    "",
    "",
  ],
  [
    "lyophilization",
    "Lyophilization",
    "During freeze-drying, ice sublimes from the frozen material into water vapor.",
    "M42 30 H88 M108 24 H175 m-9 -6 9 6 -9 6 M197 30 q9 -9 0 -18 M211 30 q9 -9 0 -18",
    "Ice",
    "Vapor",
  ],
] as const;

export function GlossaryDiagrams() {
  return (
    <dl className="mt-6 grid gap-4 sm:grid-cols-2">
      {terms.map(([id, title, description, path, left, right]) => (
        <div
          id={id}
          key={id}
          className="scroll-mt-24 rounded-xl border border-rule bg-paper-raised p-4"
        >
          <dt className="font-serif text-xl">{title}</dt>
          <dd className="mt-2 space-y-2 font-sans text-ink-soft">
            <Diagram title={title} description={description} height={50}>
              <path
                d={path}
                fill="none"
                stroke="var(--nitrogen)"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <text x="2" y="28">
                {left}
              </text>
              <text x="239" y="28">
                {right}
              </text>
            </Diagram>
            <p>{description}</p>
          </dd>
        </div>
      ))}
    </dl>
  );
}
