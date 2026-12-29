import { registryIdentifiers } from "./registry-identifiers";
import type { Compound } from "./compound";
import { massBasis } from "./mass-basis";
import { molecularData } from "./molecular-data";
import { architectureFor } from "./molecular-architecture";

export function molecularRecord(compound: Compound) {
  const { chains, tokens, precursorCount, ...data } = molecularData(compound);
  const strands = chains.length
    ? chains.map(({ name, sequence }) => ({ name, residues: [...sequence] }))
    : tokens ? [{ name: "Sequence", residues: tokens }] : [];
  const architecture = architectureFor(compound);
  const identityScope = architecture ? {
    form: architecture.provenance?.form,
    numbering: architecture.numbering,
    claimId: architecture.sequenceClaimId,
  } : undefined;
  return { slug: compound.slug, name: compound.name, ...data, registryIdentifiers: registryIdentifiers(compound), identityScope, massBasis: massBasis({ ...data, chains }), strands, precursorCount };
}

export function molarMass(weight: number, kilograms: boolean) {
  const value = kilograms ? weight / 1000 : weight;
  return value.toLocaleString("en-US", { maximumFractionDigits: 10 }) + (kilograms ? " kg/mol" : " g/mol");
}
