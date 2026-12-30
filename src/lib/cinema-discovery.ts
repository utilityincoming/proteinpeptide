// Curated teaching links only. A sequence alone doesn't establish how a
// compound is made. Keep presentation dates separate from evidence reviews.
const prompts = new Map([
  ["insulin", "Mature insulin has two chains. How does a ribosome build one chain, one residue at a time?"],
  ["hgh", "The mature hormone has 191 residues. What moves the ribosome forward by one codon?"],
  ["oxytocin", "Oxytocin has a disulfide bridge. How does the ribosome make the peptide bonds along the backbone?"],
]);

export function cinemaNote(slug: string) {
  const prompt = prompts.get(slug);
  return prompt ? { prompt, edited: "2026-12-29" } : undefined;
}
