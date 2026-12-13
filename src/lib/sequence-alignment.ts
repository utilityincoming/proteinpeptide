export function alignPair(reference: string, sequence: string): [string, string] {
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
  let first = "";
  let second = "";
  while (row || column) {
    const score = scores[row][column];
    if (row && column && score === scores[row - 1][column - 1] + (reference[row - 1] === sequence[column - 1] ? 2 : -1)) {
      first = reference[--row] + first;
      second = sequence[--column] + second;
    } else if (row && score === scores[row - 1][column] - 2) {
      first = reference[--row] + first;
      second = "-" + second;
    } else {
      first = "-" + first;
      second = sequence[--column] + second;
    }
  }
  return [first, second];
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

// A paired view is meaningful only with corresponding chains. A global alignment
// across very different lengths would mostly show gaps, even for a shared fragment.
export function canAlignChains(first: Chain[], second: Chain[]) {
  return first.length > 0 && first.length === second.length && first.every(({ name, sequence }, i) => {
    const other = second[i];
    const lengths = [sequence.length, other.sequence.length];
    return name === other.name && Math.min(...lengths) > 0 && Math.max(...lengths) <= 2 * Math.min(...lengths);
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
