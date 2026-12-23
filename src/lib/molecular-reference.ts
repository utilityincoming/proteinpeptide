import type { Compound } from "./compound";
import { massBasis } from "./mass-basis";
import { molecularData } from "./molecular-data";

export function molecularRecord(compound: Compound) {
  const { chains, tokens, precursorCount, ...data } = molecularData(compound);
  const strands = chains.length
    ? chains.map(({ name, sequence }) => ({ name, residues: [...sequence] }))
    : tokens ? [{ name: "Sequence", residues: tokens }] : [];
  return { slug: compound.slug, name: compound.name, ...data, massBasis: massBasis({ ...data, chains }), strands, precursorCount };
}

export function molarMass(weight: number, kilograms: boolean) {
  const value = kilograms ? weight / 1000 : weight;
  return value.toLocaleString("en-US", { maximumFractionDigits: 10 }) + (kilograms ? " kg/mol" : " g/mol");
}
