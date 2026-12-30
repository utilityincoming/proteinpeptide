import Link from "next/link";
import type { ReactNode } from "react";
import { INSULIN_CHAINS, LISPRO_CHAINS, OXYTOCIN_RESIDUES } from "@/lib/molecular-data";

const N = "var(--nitrogen)";
const INK = "var(--ink-soft)";
const MUTED = "var(--muted)";
const PAPER = "var(--paper-raised)";

type Entry = {
  id: string;
  term: string;
  definition: ReactNode;
  /** Accessible text alternative describing the drawing. */
  description: string;
  caption: string;
  drawing: ReactNode;
};

function Art({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <svg role="img" aria-label={title} viewBox="0 0 320 170" className="block h-auto w-full" fontSize="11">
      <title>{title}</title>
      <desc>{description}</desc>
      {children}
    </svg>
  );
}

const label = { fill: "var(--ink)", fontWeight: 600 } as const;
const note = { fill: MUTED } as const;

function Termini() {
  return (
    <>
      <defs>
        <marker id="gl-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L8 4L0 8z" fill={MUTED} />
        </marker>
      </defs>
      <path d="M70 90 L105 70 L140 90 L175 70 L210 90 L245 70" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M140 90 L175 70" stroke={N} strokeWidth="5" />
      <circle cx="40" cy="90" r="21" fill={PAPER} stroke={N} strokeWidth="2" />
      <text x="40" y="94" textAnchor="middle" style={label}>H₃N⁺</text>
      <circle cx="280" cy="70" r="21" fill={PAPER} className="stroke-reference" strokeWidth="2" />
      <text x="280" y="74" textAnchor="middle" style={label}>COO⁻</text>
      <text x="40" y="128" textAnchor="middle" style={note}>N-terminus</text>
      <text x="280" y="108" textAnchor="middle" style={note}>C-terminus</text>
      <path d="M90 140 H230" stroke={MUTED} markerEnd="url(#gl-arrow)" />
      <text x="160" y="158" textAnchor="middle" style={note}>Sequences are written N → C</text>
    </>
  );
}

function Helix() {
  return (
    <>
      <path d="M40 120 Q60 40 80 120 Q100 40 120 120 Q140 40 160 120 Q180 40 200 120 Q220 40 240 120 Q260 40 280 120"
        fill="none" stroke={N} strokeWidth="7" strokeLinecap="round" />
      <g className="stroke-reference" strokeDasharray="3 3" strokeWidth="1.5">
        <path d="M60 80 H100" /><path d="M140 80 H180" /><path d="M220 80 H260" />
      </g>
      <text x="160" y="152" textAnchor="middle" style={note}>About 3.6 residues per turn · backbone H-bonds dashed</text>
    </>
  );
}

function Sheet() {
  return (
    <>
      <defs>
        <marker id="gl-strand" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto">
          <path d="M0 0L10 5L0 10z" fill={N} />
        </marker>
      </defs>
      <g stroke={N} strokeWidth="12" markerEnd="url(#gl-strand)">
        <path d="M50 45 H250" /><path d="M270 85 H70" /><path d="M50 125 H250" />
      </g>
      <g className="stroke-reference" strokeDasharray="3 3" strokeWidth="1.5">
        {[90, 150, 210].map((x) => <path key={x} d={`M${x} 52 V78 M${x} 92 V118`} />)}
      </g>
      <text x="160" y="160" textAnchor="middle" style={note}>Antiparallel strands · arrows point N → C</text>
    </>
  );
}

/** Insulin B26–30 against lispro, taken from the catalog's own chain data. */
const human = INSULIN_CHAINS[1].sequence.slice(25, 30);
const lispro = LISPRO_CHAINS[1].sequence.slice(25, 30);

function Alignment() {
  const rows = [[...human, "G", "-"], [...lispro, "-", "R"]];
  return (
    <>
      {rows.map((row, r) => row.map((residue, c) => {
        const swapped = c < 5 && human[c] !== lispro[c];
        const gap = c >= 5;
        return (
          <text key={`${r}-${c}`} x={45 + c * 34} y={60 + r * 30} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="14"
            className={swapped ? "fill-amber" : gap && residue !== "-" ? "fill-reference" : "fill-ink"}
            style={{ fontWeight: swapped || gap ? 700 : 400 }}>
            {residue === "-" ? "–" : residue}
          </text>
        );
      }))}
      <rect x="95" y="43" width="66" height="55" rx="5" fill="var(--amber)" fillOpacity=".1" stroke="var(--amber)" />
      <rect x="198" y="43" width="66" height="55" rx="5" fill={N} fillOpacity=".07" stroke={N} strokeDasharray="4 3" />
      <text x="128" y="118" textAnchor="middle" style={note}>substitution</text>
      <text x="231" y="118" textAnchor="middle" style={note}>gap (indel)</text>
      <text x="160" y="148" textAnchor="middle" style={note}>Top: insulin B26–30 · bottom: lispro</text>
      <text x="160" y="162" textAnchor="middle" style={note}>The two gap columns are illustrative</text>
    </>
  );
}

function Stereo() {
  return (
    <>
      <path d="M160 26 V140" stroke="var(--rule)" strokeWidth="2" strokeDasharray="5 4" />
      <text x="160" y="20" textAnchor="middle" style={note}>mirror</text>
      <g fill="none" stroke={INK} strokeWidth="2">
        <path d="M100 85 L72 62 M100 85 L72 108 M100 85 L115 85" />
        <path d="M220 85 L248 62 M220 85 L248 108 M220 85 L205 85" />
      </g>
      <path d="M100 85 V45" stroke={N} strokeWidth="5" />
      <path d="M220 85 V45" stroke={N} strokeWidth="5" strokeDasharray="4 3" />
      <circle cx="100" cy="85" r="5" fill="var(--ink)" /><circle cx="220" cy="85" r="5" fill="var(--ink)" />
      <g style={label} textAnchor="middle"><text x="100" y="38">R</text><text x="220" y="38">R</text></g>
      <g style={note}>
        <text x="58" y="58">NH₂</text><text x="62" y="122">H</text><text x="118" y="89">COOH</text>
        <text x="248" y="58">NH₂</text><text x="252" y="122">H</text><text x="202" y="89" textAnchor="end">HOOC</text>
        <text x="100" y="152" textAnchor="middle">L-form (proteins)</text>
        <text x="220" y="152" textAnchor="middle">D-form (e.g. D-Phe)</text>
      </g>
    </>
  );
}

/** Oxytocin ring positions 1–6 and tail 7–9, from the catalog's residue list. */
const ring = [[70, 60], [110, 35], [150, 60], [150, 105], [110, 130], [70, 105]];
const tail = [[195, 120], [235, 120], [275, 120]];

function Cyclic() {
  const codes = OXYTOCIN_RESIDUES.map(([three]) => three);
  const one: Record<string, string> = { Cys: "C", Tyr: "Y", Ile: "I", Gln: "Q", Asn: "N", Pro: "P", Leu: "L", Gly: "G" };
  return (
    <>
      <path d={"M" + ring.map(([x, y]) => `${x} ${y}`).join(" L") + ` M150 105 L${tail.map(([x, y]) => `${x} ${y}`).join(" L")}`}
        fill="none" stroke={INK} strokeWidth="2" />
      <path d="M70 105 V60" stroke={N} strokeWidth="5" />
      {[...ring, ...tail].map(([x, y], index) => {
        const cys = index === 0 || index === 5;
        return (
          <g key={index}>
            <circle cx={x} cy={y} r="15" fill={PAPER} className={cys ? "stroke-reference" : "stroke-ink-soft"} strokeWidth="2" />
            <text x={x} y={y + 4} textAnchor="middle" style={label}>{one[codes[index]]}{cys ? index + 1 : ""}</text>
          </g>
        );
      })}
      <text x="38" y="86" style={{ fill: N, fontWeight: 600 }}>S–S</text>
      <text x="293" y="124" style={note}>NH₂</text>
      <text x="160" y="162" textAnchor="middle" style={note}>Oxytocin: Cys1–Cys6 ring and a three-residue tail</text>
    </>
  );
}

const entries: Entry[] = [
  {
    id: "termini",
    term: "N-terminus and C-terminus",
    definition: "The free amine end and the free carboxyl end of a chain. Residue numbering and sequence notation start at the N-terminus.",
    description: "A zigzag backbone with a charged amine group at the left end labeled N-terminus and a carboxylate at the right end labeled C-terminus. An arrow shows sequences read from N to C.",
    caption: "Chain ends",
    drawing: <Termini />,
  },
  {
    id: "alpha-helix",
    term: "Alpha helix",
    definition: <>A right-handed coil held by hydrogen bonds between a backbone C=O and the N–H four residues further along. <Link prefetch={false} href="/cinema/protein-folding#screen" className="text-nitrogen underline underline-offset-4">Watch a three-helix bundle fold in Film 002</Link>.</>,
    description: "A coiled line with dashed lines between turns representing backbone hydrogen bonds.",
    caption: "Secondary structure",
    drawing: <Helix />,
  },
  {
    id: "beta-sheet",
    term: "Beta sheet",
    definition: "Extended strands lying side by side, linked by hydrogen bonds between neighbouring strands. Strands can run parallel or antiparallel.",
    description: "Three broad arrows; the middle one points the opposite way. Dashed lines between them represent hydrogen bonds.",
    caption: "Secondary structure",
    drawing: <Sheet />,
  },
  {
    id: "substitution",
    term: "Substitution, insertion and deletion",
    definition: <>How the <Link href="/compare/insulin-vs-insulin-lispro" className="text-nitrogen underline underline-offset-4">comparison alignment</Link> labels a column: a changed residue, or a residue present in only one of the two sequences (a gap in the other).</>,
    description: `Two aligned rows. Insulin B26 to B30 reads ${[...human].join(" ")}; lispro reads ${[...lispro].join(" ")}. The swapped proline and lysine are boxed as substitutions. Two further columns show an illustrative gap in each row.`,
    caption: "Sequence alignment",
    drawing: <Alignment />,
  },
  {
    id: "stereochemistry",
    term: "L- and D-residues",
    definition: "Mirror-image forms of the same amino acid. Ribosomally made proteins use L-residues; several catalog peptides include D-residues, written D-Phe or D-Trp.",
    description: "Two schematic alpha carbons drawn as mirror images across a dashed line, each bearing an amine, a carboxyl, a hydrogen and a side chain R.",
    caption: "Stereochemistry (schematic)",
    drawing: <Stereo />,
  },
  {
    id: "cyclization",
    term: "Cyclic peptide",
    definition: <>A chain whose ends or side chains are joined into a ring, often by a disulfide bridge between two cysteines. <Link href="/compounds/oxytocin" className="text-nitrogen underline underline-offset-4">Oxytocin</Link> is an example.</>,
    description: "Oxytocin drawn as a six-residue ring, C Y I Q N C, closed by a disulfide between cysteine 1 and cysteine 6, followed by a tail of P L G ending in an amide.",
    caption: "Cyclization",
    drawing: <Cyclic />,
  },
];

export const GLOSSARY_ILLUSTRATION_IDS = entries.map(({ id }) => id);

export function GlossaryIllustrations() {
  return (
    <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {entries.map(({ id, term, definition, description, caption, drawing }) => (
        <div key={id} id={id} className="scroll-mt-24 rounded-xl border border-rule bg-paper-raised p-4">
          <Art title={term} description={description}>{drawing}</Art>
          <p className="mt-2 text-xs uppercase tracking-wide text-muted">{caption}</p>
          <dt className="mt-1 font-serif text-xl text-ink">{term}</dt>
          <dd className="mt-1 text-base leading-relaxed text-ink-soft">{definition}</dd>
        </div>
      ))}
    </dl>
  );
}
