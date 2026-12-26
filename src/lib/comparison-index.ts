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
