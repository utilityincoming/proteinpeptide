import { CLASS_META, isStub, type Compound } from "./compound";

const descriptions: Record<string, string> = {
  hgh: "Explore human growth hormone (somatropin), its role as a pituitary growth signal, and the sources cited in its evidence record.",
  "igf-1": "Explore insulin-like growth factor 1 (IGF-1), how it carries growth hormone signals to tissues, and the sources cited in its evidence record.",
  tesamorelin: "Explore tesamorelin, a synthetic analog of growth-hormone-releasing factor, with cited evidence organized by source and date.",
  semaglutide: "Explore semaglutide, a long-acting GLP-1 analog, and trace claims about this incretin medicine to their cited sources.",
  "insulin-lispro": "Explore insulin lispro, a rapid-acting analog of human insulin, with source citations and evidence tiers.",
  "insulin-glargine": "Explore insulin glargine, a long-acting insulin analog that supplies baseline insulin, with source citations and evidence tiers.",
  darbepoetin: "Explore darbepoetin alfa, an erythropoietin-family medicine, with source citations and evidence tiers.",
  pegfilgrastim: "Explore pegfilgrastim, the polyethylene glycol-linked form of filgrastim, with source citations and evidence tiers.",
  liraglutide: "Explore liraglutide, a GLP-1 analog with a fatty-acid chain that binds albumin, with source citations and evidence tiers.",
  dulaglutide: "Explore dulaglutide, a GLP-1 receptor agonist, with its cited reference information, source dates, and evidence tiers.",
  leuprolide: "Explore leuprolide, a GnRH analog used in hormone-driven conditions, with source citations and evidence tiers.",
  oxytocin: "See oxytocin’s nine-residue sequence and the disulfide bond that closes its ring, alongside evidence tiers and source citations.",
  "hgh-fragment-176-191": "Find the reference record for human growth hormone fragment 176–191, the C-terminal fragment related to AOD-9604.",
  "thymosin-alpha-1": "Find the reference record for thymosin alpha-1 (thymalfasin), an immune-signaling peptide, with its source and evidence tier.",
};

export function compoundDescription(compound: Compound): string {
  if (isStub(compound)) {
    const alias = compound.aliases[0];
    const name = alias ? `${compound.name} (${alias})` : compound.name;
    const group = compound.molecularClass === "named"
      ? "the catalog’s name index"
      : `the ${CLASS_META[compound.molecularClass].label.toLowerCase()} catalog`;
    return `${name} is listed in ${group} and is awaiting its first cited claim.`;
  }

  return descriptions[compound.slug] ?? compound.overview.split(/(?<=[.!?])\s+/, 1)[0];
}
