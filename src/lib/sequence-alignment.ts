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
