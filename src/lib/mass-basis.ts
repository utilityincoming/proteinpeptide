import type { molecularData } from "./molecular-data";

/**
 * What a recorded molar mass describes. Derived from the filed mass, sequence
 * and notation. It adds no claim and never replaces the cited value.
 */
export const MASS_BASES = ["chain", "modified", "unstated", "none"] as const;
export type MassBasis = (typeof MASS_BASES)[number];

export const MASS_BASIS_META: Record<MassBasis, { label: string; meaning: string }> = {
  chain: {
    label: "Unmodified chain",
    meaning: "The cited mass agrees with the sum of the recorded amino acids. That sum leaves out disulfide bonds.",
  },
  modified: {
    label: "Modified compound",
    meaning: "The cited mass covers a compound with changes such as an end cap, a ring, a disulfide bond or a nonstandard residue.",
  },
  unstated: {
    label: "Mass without a chain to check",
    meaning: "The source gives a mass for the whole compound. The record has no full sequence to compare it with.",
  },
  none: {
    label: "No cited mass",
    meaning: "The record has no cited molar mass. A mass range hides it.",
  },
};

// Average residue masses in g/mol, with one water added per chain.
const residueMass: Record<string, number> = {
  A: 71.0779, R: 156.1857, N: 114.1026, D: 115.0874, C: 103.1429, Q: 128.1292, E: 129.114,
  G: 57.0513, H: 137.1393, I: 113.1576, L: 113.1576, K: 128.1723, M: 131.1961, F: 147.1739,
  P: 97.1152, S: 87.0773, T: 101.1039, W: 186.2099, Y: 163.1733, V: 99.1311,
};
const water = 18.0153;

/** Sum for the recorded chains with free ends and no bonds between side chains. */
export function chainMass(chains: readonly { sequence: string }[]) {
  if (!chains.length) return;
  let total = 0;
  for (const { sequence } of chains) {
    total += water;
    for (const letter of sequence) {
      const mass = residueMass[letter];
      if (mass === undefined) return;
      total += mass;
    }
  }
  return total;
}

// PubChem rounds larger masses to the nearest whole number. An amide cap
// changes a chain by about 1 g/mol, so the tolerance has to stay below that.
const tolerance = 0.6;

type Molecule = Pick<ReturnType<typeof molecularData>, "weight" | "chains" | "notation">;

export function massBasis({ weight, chains, notation }: Molecule): MassBasis {
  if (weight === undefined) return "none";
  const sum = chainMass(chains);
  if (sum !== undefined) return Math.abs(weight - sum) <= tolerance ? "chain" : "modified";
  // Notation that cannot become a standard chain names a cap, ring or residue.
  return notation ? "modified" : "unstated";
}
