// Align entire residue tokens, including nonstandard monomers, without splitting them.
export function alignTokenPair(reference: readonly string[], sequence: readonly string[]): [(string | null)[], (string | null)[]] {
  const scores = Array.from({ length: reference.length + 1 }, (_, row) =>
    Array.from({ length: sequence.length + 1 }, (_, column) => -2 * (row + column)),
  );
  for (let row = 1; row <= reference.length; row++) {
    for (let column = 1; column <= sequence.length; column++) {
      scores[row][column] = Math.max(
        scores[row - 1][column - 1] + (reference[row - 1] === sequence[column - 1] ? 2 : -1),
        scores[row - 1][column] - 2,
        scores[row][column - 1] - 2,
      );
    }
  }
  let row = reference.length;
  let column = sequence.length;
  const first: (string | null)[] = [];
  const second: (string | null)[] = [];
  while (row || column) {
    const score = scores[row][column];
    if (row && column && score === scores[row - 1][column - 1] + (reference[row - 1] === sequence[column - 1] ? 2 : -1)) {
      first.push(reference[--row]);
      second.push(sequence[--column]);
    } else if (row && score === scores[row - 1][column] - 2) {
      first.push(reference[--row]);
      second.push(null);
    } else {
      first.push(null);
      second.push(sequence[--column]);
    }
  }
  return [first.reverse(), second.reverse()];
}

export function alignPair(reference: string, sequence: string): [string, string] {
  const [first, second] = alignTokenPair(reference.split(""), sequence.split(""));
  return [first.map(residue => residue ?? "-").join(""), second.map(residue => residue ?? "-").join("")];
}

export function alignSequences(sequences: string[]): string[] {
  const reference = sequences[0];
  if (!reference) return [];
  const slots = sequences.map((sequence) => {
    const [base, aligned] = alignPair(reference, sequence);
    const insertions = Array.from({ length: reference.length + 1 }, () => "");
    const residues = [];
    for (let index = 0; index < base.length; index++) {
      if (base[index] === "-") insertions[residues.length] += aligned[index];
      else residues.push(aligned[index]);
    }
    return { insertions, residues };
  });
  const widths = slots[0].insertions.map((_, index) => Math.max(...slots.map((slot) => slot.insertions[index].length)));
  return slots.map(({ insertions, residues }) => insertions.map(
    (insertion, index) => insertion.padEnd(widths[index], "-") + (residues[index] ?? ""),
  ).join(""));
}

/** How one alignment column relates the first sequence to the second. */
export type ColumnKind = "match" | "substitution" | "insertion" | "deletion" | "boundary";

export type AlignmentColumn = {
  kind: ColumnKind;
  /** Residue in the first sequence, or "-" for a gap. */
  a: string;
  /** Residue in the second sequence, or "-" for a gap. */
  b: string;
  /** 1-based residue positions within each chain; undefined at a gap. */
  posA?: number;
  posB?: number;
  /** Chain names for this column (boundary columns name the next chain). */
  chainA: string;
  chainB: string;
};

export type Chain = { name: string; sequence: string };

export type AlignmentSummary = Record<Exclude<ColumnKind, "boundary">, number> & {
  identity: number;
};

/**
 * Classifies a pairwise alignment column by column.
 * An insertion is a residue present only in the second sequence; a deletion
 * is a residue present only in the first.
 */
export function classifyPair(first: string, second: string, chainA = "Sequence", chainB = "Sequence"): AlignmentColumn[] {
  const [a, b] = alignPair(first, second);
  let posA = 0;
  let posB = 0;
  return [...a].map((residueA, index) => {
    const residueB = b[index];
    const gapA = residueA === "-";
    const gapB = residueB === "-";
    if (!gapA) posA++;
    if (!gapB) posB++;
    const kind: ColumnKind = gapA ? "insertion" : gapB ? "deletion" : residueA === residueB ? "match" : "substitution";
    return { kind, a: residueA, b: residueB, posA: gapA ? undefined : posA, posB: gapB ? undefined : posB, chainA, chainB };
  });
}

/**
 * Aligns chains pairwise by order (chain A with chain A, …). A chain with no
 * partner aligns entirely as an insertion or deletion. Boundary columns
 * separate chains so they are never aligned across a chain break.
 */
export function alignChains(first: Chain[], second: Chain[]): AlignmentColumn[] {
  const count = Math.max(first.length, second.length);
  const columns: AlignmentColumn[] = [];
  for (let index = 0; index < count; index++) {
    const chainA = first[index] ?? { name: "—", sequence: "" };
    const chainB = second[index] ?? { name: "—", sequence: "" };
    if (index > 0) columns.push({ kind: "boundary", a: "|", b: "|", chainA: chainA.name, chainB: chainB.name });
    columns.push(...classifyPair(chainA.sequence, chainB.sequence, chainA.name, chainB.name));
  }
  return columns;
}

export function summarizeAlignment(columns: AlignmentColumn[]): AlignmentSummary {
  const summary = { match: 0, substitution: 0, insertion: 0, deletion: 0, identity: 0 };
  for (const column of columns) if (column.kind !== "boundary") summary[column.kind]++;
  const aligned = summary.match + summary.substitution + summary.insertion + summary.deletion;
  summary.identity = aligned ? Math.round((summary.match / aligned) * 1000) / 10 : 0;
  return summary;
}

/** A row's relation to the reference row at one column; "none" when both are gaps. */
export type RowKind = Exclude<ColumnKind, "boundary"> | "none";

export type MultiColumn =
  | { kind: "boundary"; chains: string[] }
  | {
      kind: "aligned";
      /** One residue or "-" per track, reference first. */
      residues: string[];
      /** 1-based position within each track's chain; undefined at a gap. */
      positions: (number | undefined)[];
      chains: string[];
      /** Each track against the reference (track 0 is always "match" or "none"). */
      kinds: RowKind[];
      /** Every track has the same residue and none has a gap. */
      conserved: boolean;
    };

export type Track = { name: string; chains: Chain[] };

function rowKind(reference: string, residue: string): RowKind {
  if (reference === "-") return residue === "-" ? "none" : "insertion";
  if (residue === "-") return "deletion";
  return reference === residue ? "match" : "substitution";
}

/**
 * Star alignment of up to four tracks against the first, chain by chain in
 * recorded order. Insertions relative to the reference share columns across
 * tracks, so every track reads left to right with its residues intact.
 */
export function alignTracks(tracks: Track[]): MultiColumn[] {
  const chainCount = Math.max(0, ...tracks.map(({ chains }) => chains.length));
  const columns: MultiColumn[] = [];
  for (let index = 0; index < chainCount; index++) {
    const chains = tracks.map(({ chains }) => chains[index] ?? { name: "—", sequence: "" });
    const names = chains.map(({ name }) => name);
    if (index > 0) columns.push({ kind: "boundary", chains: names });
    const rows = alignSequences(chains.map(({ sequence }) => sequence));
    const width = Math.max(0, ...rows.map((row) => row.length));
    const padded = rows.map((row) => row.padEnd(width, "-"));
    const counters = tracks.map(() => 0);
    for (let column = 0; column < width; column++) {
      const residues = padded.map((row) => row[column]);
      const positions = residues.map((residue, track) => residue === "-" ? undefined : ++counters[track]);
      const kinds = residues.map((residue) => rowKind(residues[0], residue));
      const conserved = residues.every((residue) => residue !== "-" && residue === residues[0]);
      columns.push({ kind: "aligned", residues, positions, chains: names, kinds, conserved });
    }
  }
  return columns;
}

/** Per-track counts against the reference; identity is matches over columns where either has a residue. */
export function summarizeTracks(columns: MultiColumn[], trackCount: number): AlignmentSummary[] {
  return Array.from({ length: trackCount }, (_, track) => {
    const summary = { match: 0, substitution: 0, insertion: 0, deletion: 0, identity: 0 };
    for (const column of columns) {
      if (column.kind !== "aligned") continue;
      const kind = column.kinds[track];
      if (kind !== "none") summary[kind]++;
    }
    const total = summary.match + summary.substitution + summary.insertion + summary.deletion;
    summary.identity = total ? Math.round((summary.match / total) * 1000) / 10 : 0;
    return summary;
  });
}
