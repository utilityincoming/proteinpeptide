import { catalogByClass } from "./catalog";
import {
  groupClaimsByTier,
  hasVerifiedClaims,
  MARKET_META,
  PART_META,
  type Compound,
  type MolecularClass,
} from "./compound";
import { molecularData } from "./molecular-data";

export const classTitles: Record<MolecularClass, string> = {
  growth_hormone_family: "Growth hormone, IGF-1 and related peptides",
  metabolic: "Metabolic peptides and proteins: insulin, GLP-1 and glucagon",
  hematopoietic: "Blood cell growth factors: erythropoietin and G-CSF",
  growth_factors: "Growth factors: EGF, FGFs and related proteins",
  immunomodulators: "Type I interferons: interferon alfa and beta",
  reproductive: "Reproductive hormones and GnRH analogs",
  endocrine: "Endocrine peptides and hormone analogs",
  melanocortin: "Melanocortin peptides and receptor selectivity",
  transferrins: "Iron-binding proteins: lactoferrin and transferrin",
  albumin_family: "Serum albumin and vitamin D-binding protein",
  globins: "Globins: hemoglobin, myoglobin and neuroglobin",
  antioxidant_enzymes: "Antioxidant enzymes: catalase and superoxide dismutases",
  cardiac_troponins: "Cardiac troponin I and T in muscle contraction",
  ferritins: "Ferritin heavy and light chains and mitochondrial ferritin",
  named: "Peptides by name: BPC-157, Epitalon and GHK-Cu",
};

const searchDescriptions: Record<MolecularClass, string> = {
  growth_hormone_family: "Explore growth hormone, IGF-1, secretagogues and somatostatin analogs by their roles in the growth hormone axis.",
  metabolic: "Compare insulin, glucagon and incretin peptides. Review chain structure, molecular mass and cited findings for native hormones and analogs.",
  hematopoietic: "Compare blood cell growth factors, including erythropoietin and G-CSF, and see how they relate to red blood cells and neutrophils.",
  growth_factors: "Explore EGF, fibroblast growth factors and follistatin. Compare how these proteins influence growth and signaling between cells.",
  immunomodulators: "Compare interferon alfa and interferon beta, two type I interferons involved in the cellular response to infection.",
  reproductive: "Explore GnRH agonists and antagonists, kisspeptin and oxytocin. Compare their roles in reproductive signaling and the outcomes studied.",
  endocrine: "Browse peptide hormones involved in signaling across the gut, skeleton and kidneys, including calcitonin, teriparatide and related compounds.",
  melanocortin: "Compare melanocortin peptides such as afamelanotide and bremelanotide by sequence, receptor selectivity and cited evidence.",
  transferrins: "Compare lactoferrin and serum transferrin, two iron-binding proteins. Review human chain lengths and sources for each record.",
  albumin_family: "Compare serum albumin and vitamin D-binding protein. Explore shared sequence features, mature chain boundaries and transport roles.",
  globins: "Explore how hemoglobin, myoglobin and neuroglobin differ. Compare oxygen transport in blood with oxygen storage in muscle.",
  antioxidant_enzymes: "Compare catalase and three superoxide dismutases. Trace which enzymes act on superoxide and which break down hydrogen peroxide.",
  cardiac_troponins: "Compare cardiac troponin I and T. See how inhibition and tropomyosin binding contribute to the function of the cardiac troponin complex.",
  ferritins: "Compare ferritin heavy and light chains with mitochondrial ferritin. Explore the proteins that form iron storage shells.",
  named: "Browse BPC-157, Epitalon, GHK-Cu and other peptides by name. Check each record for its molecular identity and supporting evidence.",
};

const overview: Record<MolecularClass, string> = {
  growth_hormone_family:
    "This class collects molecules associated with the growth hormone axis, from pituitary growth hormone to insulin-like growth factor and peptides associated with hormone release. Somatostatin analogs and growth hormone secretagogues occupy different positions in that system. Membership describes the biological axis and does not establish a common sequence or receptor.",
  metabolic:
    "Insulin, glucagon, and incretin peptides participate in the regulation of nutrient metabolism. The catalog groups native hormones with related analogs and fusion proteins. Mature insulin has two peptide chains, while the incretin records include molecules with distinct chain structures. Sequence and mass values refer to the individual molecular record.",
  hematopoietic:
    "Hematopoietic signaling proteins regulate the production of blood cells. The erythropoietin family is associated with red blood cell development, while granulocyte colony-stimulating factor is associated with neutrophil production. The records include recombinant proteins and modified forms. A shared role in blood cell development does not imply a shared receptor or chain length.",
  growth_factors:
    "Growth factors and related regulatory proteins participate in signaling between cells during growth and differentiation. This group includes epidermal growth factor and proteins that influence the availability of other signaling molecules, such as follistatin. The biological role defines the filing category, while individual records identify the protein and its available structural evidence.",
  immunomodulators:
    "Interferons are signaling proteins involved in the cellular response to infection. Interferon alfa and interferon beta belong to the type I interferon family and share a receptor system. Their sequences and product identities remain distinct. Each record separates evidence for the protein itself from evidence associated with a particular product.",
  reproductive:
    "Peptides in this class participate in reproductive signaling. Gonadotropin-releasing hormone analogs include agonists and antagonists at the pituitary receptor. Other records, including oxytocin and kisspeptin, represent separate signaling systems. The class groups molecules by their biological context while preserving differences in receptor, sequence, and the sources available for each compound.",
  endocrine:
    "This group includes peptide hormones and related molecules involved in signaling across tissues, including the gut, skeleton, and kidney. The compounds span several receptor families and chain architectures. The endocrine filing groups those records for comparison while each monograph identifies the structural or biological statements supported by its own sources.",
  melanocortin:
    "Melanocortin peptides interact with members of the melanocortin receptor family. This class includes analogs related to melanocyte-stimulating hormone, with differences in sequence and receptor selectivity. The records distinguish molecular identity from the filing status of a particular product. Residue counts and evidence tiers describe each compound separately within the class.",
  transferrins:
    "Lactoferrin and serum transferrin share a capacity for binding iron. The records distinguish their human chain lengths and trace the evidence for gene organization and alternative transcripts.",
  albumin_family:
    "Serum albumin and vitamin D-binding protein share sequence features. The entries cover mature chain boundaries, the regulation of colloid osmotic pressure and the transport of vitamin D.",
  globins:
    "The alpha and beta chains of hemoglobin A carry oxygen together. Myoglobin and neuroglobin also contain heme. The records distinguish oxygen storage in muscle from observations about gene expression in the brain and gas binding by neuroglobin.",
  antioxidant_enzymes:
    "The three superoxide dismutases act on superoxide. Catalase breaks down hydrogen peroxide. The records link each enzyme to its reaction and distinguish the length of a protein chain from the number of subunits in an enzyme.",
  cardiac_troponins:
    "The cardiac troponin complex helps heart muscle respond to calcium. These records cover the inhibitory subunit and the subunit that binds tropomyosin. Each entry identifies the corresponding human gene and canonical chain.",
  ferritins:
    "Ferritins store iron inside a protein shell. The heavy and light chain records describe two components of a shared assembly. Mitochondrial ferritin has a separate gene and assembles from identical subunits after processing.",
  named:
    "These entries are filed under their recorded names. The catalog assigns no common receptor, sequence motif, or biological role to this group. A registry record may establish a molecular formula or sequence for an individual entry. Those observations apply to the identified molecule and cannot be generalized to its neighbors in the table.",
};

export function classPath(id: MolecularClass) {
  return `/classes/${id.replaceAll("_", "-")}`;
}

export const hubs = catalogByClass()
  .filter((group) => group.compounds.length)
  .map((group) => ({
    ...group,
    slug: group.meta.id.replaceAll("_", "-"),
    overview: overview[group.meta.id],
    searchDescription: searchDescriptions[group.meta.id],
  }));

export function classRow(compound: Compound) {
  const tiers = groupClaimsByTier(compound.claims.filter(c => !c.placeholder && c.source.trim()))
    .map(group => group.meta.short);
  return {
    slug: compound.slug,
    name: compound.name,
    count: molecularData(compound).count,
    part: PART_META[compound.part].label,
    market: MARKET_META[compound.market].label,
    tier: tiers[0] ?? "None",
    tiers,
    verified: hasVerifiedClaims(compound),
  };
}
