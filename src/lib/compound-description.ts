import { CLASS_META, MARKET_META, TIER_META, citedClaims, type Compound } from "./compound";
import { molecularData } from "./molecular-data";
import { evidenceDate, evidenceStatus } from "./evidence-copy";

// Keep search copy separate from the longer introductions readers see on profiles.
const searchDescriptions: Partial<Record<string, string>> = {
  "insulin": "Review human insulin’s two-chain structure, the Humulin R indication and rates of hypoglycemia in a crossover trial of insulin lispro and regular human insulin.",
  "ll-37": "Review the LL-37 peptide sequence and the HEAL trial, which found no significant difference in venous leg ulcer closure between LL-37 and placebo.",
  "tesamorelin": "Review tesamorelin’s 44-residue sequence and distinguish a rat study of diet and antiretroviral therapy from human trials measuring visceral fat.",
  "octreotide": "Octreotide is a cyclic somatostatin analog. Compare the Sandostatin injection label for acromegaly with the PROMID study of metastatic midgut tumors.",
  "epo": "Erythropoietin is a glycoprotein encoded by EPO. Review the epoetin alfa label and the CHOIR trial of hemoglobin targets in chronic kidney disease.",
  "filgrastim": "Filgrastim is recombinant G-CSF. See how a randomized trial measured fever with neutropenia during chemotherapy for small-cell lung cancer.",
  "insulin-lispro": "Insulin lispro reverses residues B28 and B29 of human insulin. A crossover trial compared hypoglycemia rates with regular human insulin.",
  "darbepoetin": "Review the Aranesp label for darbepoetin alfa and the TREAT study of anemia in people with type 2 diabetes and chronic kidney disease who were off dialysis.",
  "pegfilgrastim": "Pegfilgrastim links filgrastim to polyethylene glycol. A breast cancer trial measured febrile neutropenia during docetaxel chemotherapy.",
  "sermorelin": "Explore sermorelin’s amidated 29-residue sequence. Compare growth hormone release in bovine pituitary cells with height velocity in a pediatric study.",
  "dulaglutide": "Dulaglutide is a fusion protein containing a GLP-1 analog. Review the Trulicity label and cardiovascular outcomes in the REWIND trial in type 2 diabetes.",
  "oxytocin": "Oxytocin has nine residues. Review the Pitocin label and how CHAMPION measured blood loss and additional uterotonic use after vaginal birth.",
  "cjc-1295": "CJC-1295 · Research use only. Compare growth hormone measurements in rats with hormone responses in placebo-controlled studies of healthy adults.",
  "ipamorelin": "Ipamorelin · Research use only. Compare rat pituitary cell experiments with a phase 2 trial measuring time to tolerate a solid meal after bowel surgery.",
  "hexarelin": "Hexarelin · Research use only. Review its modified tryptophan, receptor expression in rats and overnight growth hormone measurements in seven volunteers.",
  "aod-9604": "AOD-9604 · Research use only. Examine the disulfide bridge, a mouse body fat study and why human IGF-1 measurements cannot establish weight loss.",
  "hgh-fragment-176-191": "hGH fragment 176–191 · Research use only. Review the 16-residue sequence and blood glucose measurements in a rat study of synthetic growth hormone fragments.",
  "kisspeptin-10": "Kisspeptin-10 · Research use only. Explore the amidated sequence, studies in cultured cells and luteinizing hormone responses in men and women.",
  "melanotan-ii": "Melanotan II · Research use only. Review its cyclic structure, temperature measurements in mice and a phase 1 pigmentation study in three volunteers.",
  "thymosin-alpha-1": "Thymosin alpha-1 · Research use only. Review its acetylated sequence, dendritic cell experiments and the endpoints of the ETASS and TESTS sepsis trials.",
  "cagrilintide": "Cagrilintide · Research use only. Compare amylin receptor studies in mice with a phase 2 trial measuring weight change in adults at 26 weeks.",
  "survodutide": "Survodutide · Research use only. Explore its modified structure, glucose studies in mice and a 46-week phase 2 weight study in adults without diabetes.",
  "mazdutide": "Mazdutide · Research use only. Review the peptide structure, experiments in diabetic mice and a phase 2 study of weight change at 24 weeks in China.",
  "retatrutide": "Retatrutide · Research use only. Compare GIP, GLP-1 and glucagon receptor assays with the weight endpoint in a phase 2 trial in adults.",
  "bdnf": "Brain-derived neurotrophic factor (BDNF) signals through NTRK2. Review the mature protein sequence and a study of BDNF messenger RNA in adult brain tissue.",
  "fgf23": "Fibroblast growth factor 23 regulates phosphate transport in kidney tubules. Review the FGF23 precursor, mature sequence and evidence from bone biopsies.",
  "fgf1": "Explore fibroblast growth factor 1 (FGF1), its role in cell migration and blood vessel formation, and how researchers mapped the human gene.",
  "fgf2": "Fibroblast growth factor 2 (FGF2) binds FGFR1 through FGFR4. Review the protein sequence and evidence comparing messenger RNA with protein levels.",
  "fgf21": "Explore fibroblast growth factor 21 (FGF21), glucose uptake in fat cells, gene expression in mouse liver and plasma measurements in human studies.",
  "amh": "Anti-Müllerian hormone (AMH) binds AMHR2. Review its role in SMAD signaling and early studies of the human and bovine genes for Müllerian inhibiting substance.",
  "shbg": "Sex hormone-binding globulin (SHBG) carries androgens in blood. Review its amino acid sequence, steroid binding per dimer and studies of the human gene.",
  "tbg": "Thyroxine-binding globulin (TBG) carries thyroid hormones in serum. See how researchers compared the predicted sequence with the mature human protein.",
  "plgf": "Placenta growth factor binds VEGFR-1. Explore its role in endothelial cell migration and the extra segment that distinguishes PlGF-2 from PlGF-1.",
  "vegf-b": "Vascular endothelial growth factor B has several forms. Review alternative splicing and how processing of VEGF-B186 affects binding to neuropilin-1.",
  "vitamin-d-binding-protein": "Vitamin D-binding protein transports vitamin D and binds extracellular actin. Explore how its sequence relates to other members of the albumin family.",
  "sod1": "Superoxide dismutase 1 (SOD1) uses copper and zinc. Review its reaction, protein sequence and the exon structure of the human gene on chromosome 21.",
  "cardiac-troponin-i": "Cardiac troponin I provides the inhibitory function of the troponin complex. Review its predicted sequence and role in the heart muscle response to calcium.",
  "cardiac-troponin-t": "Cardiac troponin T binds tropomyosin. Explore its role in muscle contraction and research on its messenger RNA in fetal and postnatal heart tissue.",
  "sod2": "Superoxide dismutase 2 (SOD2) uses manganese. See how cells make this enzyme in the cytosol and import it into mitochondria to remove superoxide.",
  "sod3": "Superoxide dismutase 3 (SOD3) acts outside cells. Review its reaction and the predicted signal peptide that precedes the mature enzyme.",
};

export function compoundDescription(compound: Compound): string {
  const summary = searchDescriptions[compound.slug];
  if (summary) return summary;
  const group = CLASS_META[compound.molecularClass].label;
  const filing = compound.market === "research_use_only" ? MARKET_META[compound.market].label : group;
  const claims = citedClaims(compound);
  if (claims.some(c => c.limitation && !c.highlight)) {
    const count = molecularData(compound).count;
    if (!count || !claims.some(c => c.tier === "preclinical" && !c.placeholder)) {
      return compound.overview;
    }
    const subjects = claims.some(c => c.tier === "clinical")
      ? "human and preclinical studies" : "preclinical studies";
    const description = `${compound.name} · ${filing}. Review the ${count}-residue sequence, structural features and findings from ${subjects}, with sources and study limits.`;
    return description.length > 160 ? description.replace("structural features", "structure") : description;
  }
  const lead = `${compound.name} · ${filing}. ${evidenceStatus(compound)}.`;
  const first = claims.find((claim) => !claim.placeholder);
  if (!first) return claims.length ? `${lead} Source dates unverified.` : lead;
  const tier = TIER_META[first.tier].label;
  return `${lead} ${tier} · ${evidenceDate(first)}.`;
}
