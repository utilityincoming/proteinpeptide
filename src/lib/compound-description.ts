import { CLASS_META, MARKET_META, TIER_META, citedClaims, type Compound } from "./compound";
import { molecularData } from "./molecular-data";
import { evidenceDate, evidenceStatus } from "./evidence-copy";

// Keep search copy separate from the longer introductions readers see on profiles.
const searchDescriptions: Partial<Record<string, string>> = {
  "semaglutide": "Semaglutide has 31 residues. Compare weight change in STEP 1 with HbA1c in SURPASS-2 and see which participants had type 2 diabetes.",
  "tirzepatide": "Tirzepatide targets GIP and GLP-1 receptors. See how SURPASS-2 and SURMOUNT-5 compared it with semaglutide for HbA1c and weight change.",
  "bpc-157": "BPC-157 · Research use only. A knee pain survey had no placebo group. See why self-reported pain changes cannot establish tendon repair.",
  "ghk-cu": "GHK-Cu · Research use only. Compare collagen synthesis in cell cultures with changes in ulcer area and redness after laser resurfacing in human studies.",
  "tb-500": "TB-500 · Research use only. See how researchers identified a thymosin fragment and which metabolite they tested in a fibroblast wound assay.",
  "hgh": "Human growth hormone has 191 residues. Review the mature somatotropin chain and changes in serum IGF-I in adolescents with growth hormone deficiency.",
  "insulin-aspart": "How does insulin aspart differ from human insulin at B28? Compare HbA1c measurements in an insulin pump study and the SUSTAIN 11 trial.",
  "insulin-glulisine": "Insulin glulisine was compared with aspart and lispro in a pump study. See how researchers distinguished HbA1c from suspected infusion set blockages.",
  "insulin-glargine": "Review the Lantus label for insulin glargine and compare two trial endpoints, cardiovascular events in DEVOTE and HbA1c at 52 weeks in a detemir trial.",
  "insulin-detemir": "How did HbA1c change over 52 weeks with insulin detemir and glargine? Review the results in type 2 diabetes and the limits of the comparison.",
  "insulin-degludec": "What did DEVOTE measure? Compare major cardiovascular events with insulin degludec and glargine and review the trial’s noninferiority criterion.",
  "palifermin": "How often did severe oral mucositis occur with palifermin or placebo during intensive cancer therapy? Review the trial endpoint and the FGF7 precursor.",
  "becaplermin": "Review the PDGF-B precursor and how a phase 3 trial compared complete ulcer closure with becaplermin gel and placebo in diabetic neuropathic ulcers.",
  "interferon-beta": "See how PRISMS measured relapses over two years with interferon beta-1a in relapsing-remitting multiple sclerosis and what the correction leaves open.",
  "lanreotide": "How did CLARINET measure progression-free survival? Review the comparison of lanreotide with placebo in advanced enteropancreatic neuroendocrine tumors.",
  "pasireotide": "Review urinary cortisol outcomes with pasireotide in Cushing’s disease and see why the corrected six-month count differs from the two-month median change.",
  "exenatide": "How did EXSCEL compare cardiovascular outcomes? Compare extended-release exenatide with placebo and review the limits of the composite endpoint.",
  "lixisenatide": "Explore the ELIXA trial of lixisenatide after acute coronary syndrome. Compare the cardiovascular outcomes and confidence interval with placebo.",
  "glucagon": "How did a crossover study compare intranasal and intramuscular glucagon? Review the glucose recovery endpoint in adults with type 1 diabetes.",
  "goserelin": "Review how a breast cancer trial measured ovarian failure at two years and which participants had complete data for the goserelin comparison.",
  "triptorelin": "How did a breast cancer study track menstrual recovery? Compare five-year estimates for chemotherapy with and without triptorelin.",
  "histrelin": "Review the timing of menarche after histrelin implant removal in girls with central precocious puberty and see how many had a recorded date.",
  "nafarelin": "After surgery for endometriosis, how many women needed alternative therapy? Review the nafarelin and placebo groups and follow-up findings.",
  "ganirelix": "How did researchers monitor premature luteinizing hormone surges during ovarian stimulation? Review the randomized trial of ganirelix and cetrorelix.",
  "cetrorelix": "Compare cetrorelix with ganirelix in an open-label ovarian stimulation trial and see what the absence of premature LH surges can establish.",
  "cosyntropin": "Compare cortisol measurements after cosyntropin in healthy adults tested in the morning and afternoon with the endpoint in a pneumonia trial.",
  "desmopressin": "What did a 12-week trial find about nighttime urination? Review desmopressin and placebo results in women with nocturia due to nocturnal polyuria.",
  "teriparatide": "Review new vertebral fractures in trials of teriparatide for postmenopausal osteoporosis and see which fracture outcome the ACTIVE correction addressed.",
  "abaloparatide": "How did ACTIVE measure vertebral fractures with abaloparatide? See why the corrected figure on major osteoporotic fractures covers a different outcome.",
  "calcitonin": "Explore the PROOF trial of nasal salmon calcitonin in postmenopausal osteoporosis and see how researchers counted new vertebral fractures.",
  "etelcalcetide": "How did parathyroid hormone levels change with etelcalcetide? Review two trials in people receiving hemodialysis who had secondary hyperparathyroidism.",
  "teduglutide": "How much did weekly parenteral support volume change at 24 weeks? Compare teduglutide with placebo in a short bowel syndrome trial.",
  "linaclotide": "See how two chronic constipation trials defined a response to linaclotide and compared complete spontaneous bowel movements with placebo.",
  "plecanatide": "What counted as a durable response in a 12-week plecanatide trial? Review complete spontaneous bowel movements in chronic idiopathic constipation.",
  "setmelanotide": "Compare the POMC and LEPR trials of setmelanotide and see how many participants reached the prespecified weight loss threshold at about one year.",
  "bremelanotide": "Review the cyclic structure of bremelanotide and the sexual desire scores reported in two phase 3 trials in women with hypoactive sexual desire disorder.",
  "afamelanotide": "How did researchers measure time in sunlight without pain? Compare afamelanotide with placebo in people with erythropoietic protoporphyria.",
  "igf-1-des": "IGF-1 DES · Research use only. Review the three missing N-terminal residues in a bovine IGF-I variant and the separate tracer clearance study in rats.",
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
