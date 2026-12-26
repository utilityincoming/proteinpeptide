import type { MolecularClass } from "./compound";

export type Subgroup = { id: string; label: string; members: readonly string[] };

/**
 * Closer families within a molecular class. Members share a receptor, target,
 * parent molecule or protein family. A compound without a clear match stays out.
 * Membership groups pages for navigation. It makes no claim about effects.
 */
export const comparisonSubgroups: Partial<Record<MolecularClass, readonly Subgroup[]>> = {
  metabolic: [
    { id: "incretin-amylin", label: "Incretin and amylin peptides", members: [
      "semaglutide", "tirzepatide", "liraglutide", "dulaglutide", "exenatide", "lixisenatide",
      "retatrutide", "survodutide", "mazdutide", "cagrilintide",
    ] },
    { id: "insulins", label: "Insulin and insulin analogs", members: [
      "insulin", "insulin-lispro", "insulin-aspart", "insulin-glulisine",
      "insulin-glargine", "insulin-detemir", "insulin-degludec",
    ] },
    { id: "adipokines", label: "Adipokines", members: ["leptin", "adiponectin", "resistin"] },
    { id: "apolipoproteins", label: "Apolipoproteins", members: ["apoa1", "apoe"] },
  ],
  growth_hormone_family: [
    { id: "ghrh-analogs", label: "GHRH analogs", members: ["tesamorelin", "sermorelin", "cjc-1295"] },
    { id: "gh-secretagogues", label: "Growth hormone secretagogues", members: ["ipamorelin", "ghrp-2", "ghrp-6", "hexarelin"] },
    { id: "somatostatin-analogs", label: "Somatostatin analogs", members: ["octreotide", "lanreotide", "pasireotide"] },
    { id: "growth-hormone", label: "Growth hormone and fragments", members: ["hgh", "aod-9604", "hgh-fragment-176-191"] },
    { id: "igf-1", label: "IGF-1 and variants", members: ["igf-1", "igf-1-lr3", "igf-1-des"] },
    { id: "igf-binding-proteins", label: "IGF-binding proteins", members: ["igfbp-1", "igfbp-3"] },
  ],
  endocrine: [
    { id: "parathyroid-hormone", label: "Parathyroid hormone and analogs", members: ["teriparatide", "abaloparatide", "parathyroid-hormone"] },
    { id: "guanylate-cyclase-c", label: "Guanylate cyclase-C agonists", members: ["linaclotide", "plecanatide"] },
    { id: "renin-angiotensin", label: "Renin and angiotensinogen", members: ["angiotensinogen", "renin"] },
    { id: "thyroid-hormone-carriers", label: "Thyroid hormone carriers", members: ["tbg", "transthyretin"] },
  ],
  reproductive: [
    { id: "gnrh-agonists", label: "GnRH agonists", members: ["leuprolide", "goserelin", "triptorelin", "histrelin", "nafarelin"] },
    { id: "gnrh-antagonists", label: "GnRH antagonists", members: ["ganirelix", "cetrorelix"] },
  ],
  growth_factors: [
    { id: "neurotrophins", label: "Neurotrophins", members: ["bdnf", "ngf", "nt-3", "nt-4"] },
    { id: "fibroblast-growth-factors", label: "Fibroblast growth factors", members: ["fgf1", "fgf2", "palifermin"] },
    { id: "vascular-growth-factors", label: "Vascular growth factors", members: ["plgf", "vegf-b"] },
  ],
  hematopoietic: [
    { id: "erythropoietins", label: "Erythropoietins", members: ["epo", "darbepoetin"] },
    { id: "g-csf", label: "Granulocyte colony-stimulating factors", members: ["filgrastim", "pegfilgrastim"] },
  ],
  named: [
    { id: "mitochondrial-peptides", label: "Mitochondrial peptides", members: ["mots-c", "humanin", "shlp2"] },
  ],
};

const subgroups = new Map(Object.values(comparisonSubgroups).flat()
  .flatMap(group => group.members.map(slug => [slug, group] as const)));

export function comparisonSubgroup(slug: string): Subgroup | undefined {
  return subgroups.get(slug);
}

/** Two different compounds filed in the same subgroup. */
export function sharedSubgroup(a: string, b: string): Subgroup | undefined {
  const group = subgroups.get(a);
  return a !== b && group && group === subgroups.get(b) ? group : undefined;
}

/**
 * Reviewed pairs indexed for a reason the other rules miss. Each entry names the
 * claims behind it, one per compound in slug order.
 */
export const allowedPairs: Readonly<Record<string, { reason: string; evidence: readonly [string, string] }>> = {
  "bpc-157-vs-tb-500": {
    reason: "Two research peptides whose names say nothing about their sequences. The page tells the 15-residue chain from the seven-residue fragment.",
    evidence: ["bpc-157-pubchem", "tb-500-pubchem"],
  },
  "cjc-1295-vs-ipamorelin": {
    reason: "Two peptide types in one class. The page tells the modified 30-residue chain from the pentapeptide.",
    evidence: ["cjc-1295-sequence", "ipamorelin-pubchem"],
  },
  "hgh-vs-tesamorelin": {
    reason: "The names share words but the parent molecules differ. Tesamorelin follows growth hormone-releasing factor, not growth hormone.",
    evidence: ["hgh-uniprot-identity", "tesamorelin-identity"],
  },
  "tb-500-vs-thymosin-alpha-1": {
    reason: "Two different thymosins. TB-500 is a thymosin beta-4 fragment, so the thymosin alpha-1 sepsis trial does not describe it.",
    evidence: ["pmid-22962027", "pmid-39814420"],
  },
};

/**
 * Reviewed pairs that meet a general rule but give a searcher little to go on.
 * Their pages stay live with noindex. Check Search Console before adding more.
 */
export const excludedPairs: readonly { reason: string; pairs: readonly string[] }[] = [
  {
    reason: "One compound was only a measured marker in the study they share.",
    pairs: [
      "adiponectin-vs-insulin-aspart",
      "adiponectin-vs-insulin-detemir",
      "adiponectin-vs-insulin-glargine",
      "insulin-aspart-vs-leptin",
      "insulin-detemir-vs-leptin",
      "insulin-glargine-vs-leptin",
      "insulin-aspart-vs-resistin",
      "insulin-detemir-vs-resistin",
      "exenatide-vs-fgf21",
      "fgf21-vs-glucagon",
      "fgf21-vs-insulin-glargine",
      "fgf21-vs-liraglutide",
      "cjc-1295-vs-igf-1",
      "igf-1-vs-octreotide",
      "igf-1-vs-pasireotide",
      "igf-1-vs-tesamorelin",
      "fgf23-vs-teriparatide",
    ],
  },
  {
    reason: "The shared study only measured both proteins.",
    pairs: [
      "fgf2-vs-ngf",
    ],
  },
  {
    reason: "The answer sets unrelated study measurements side by side and does not tell the two compounds apart.",
    pairs: [
      "cagrilintide-vs-dulaglutide",
      "cagrilintide-vs-lixisenatide",
      "dulaglutide-vs-survodutide",
      "exenatide-vs-mazdutide",
      "exenatide-vs-retatrutide",
      "exenatide-vs-survodutide",
      "lixisenatide-vs-mazdutide",
      "lixisenatide-vs-retatrutide",
      "lixisenatide-vs-survodutide",
      "insulin-degludec-vs-insulin-glulisine",
      "insulin-detemir-vs-insulin-glulisine",
      "insulin-detemir-vs-insulin-lispro",
    ],
  },
  {
    reason: "The two GnRH agonists were studied in unrelated conditions.",
    pairs: [
      "goserelin-vs-histrelin",
      "goserelin-vs-nafarelin",
      "histrelin-vs-nafarelin",
      "nafarelin-vs-triptorelin",
    ],
  },
  {
    reason: "The palifermin trial result does not help distinguish the two growth factors.",
    pairs: [
      "fgf1-vs-palifermin",
      "fgf2-vs-palifermin",
    ],
  },
  {
    reason: "The answer explains how to count residues in cagrilintide and says little about exenatide.",
    pairs: ["cagrilintide-vs-exenatide"],
  },
];
