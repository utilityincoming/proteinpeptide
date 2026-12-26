import { CLASS_META, MARKET_META, TIER_META, citedClaims, type Compound } from "./compound";
import { molecularData } from "./molecular-data";
import { evidenceDate, evidenceStatus } from "./evidence-copy";

/** Page titles that say what the compound is and its filed status. 60 characters or fewer. */
const searchTitles: Partial<Record<string, string>> = {
  semaglutide: "Semaglutide (Ozempic, Wegovy): FDA-approved GLP-1 peptide",
  "bpc-157": "BPC-157: research-use-only peptide, sequence and evidence",
  hgh: "Human growth hormone (HGH) — 191 amino acids and IGF-I",
};

export const compoundTitle = (slug: string) => searchTitles[slug];

// Keep search copy separate from the longer introductions readers see on profiles.
const searchDescriptions: Partial<Record<string, string>> = {
  "semaglutide": "Semaglutide is a GLP-1 receptor agonist approved as Ozempic for type 2 diabetes and Wegovy for weight reduction. Compare the labels and STEP 1 trial results.",
  "tirzepatide": "Tirzepatide targets GIP and GLP-1 receptors. Use the SURPASS-2 trial to see how a change in HbA1c differs in percent and percentage points.",
  "bpc-157": "BPC-157 is a 15-amino-acid peptide filed as research use only. See the cited knee pain survey, which had no placebo group, and what it can’t show.",
  "ghk-cu": "GHK-Cu · Research use only. Compare collagen synthesis in cell cultures with changes in ulcer area and redness after laser resurfacing in human studies.",
  "tb-500": "TB-500 · Research use only. See how researchers identified a thymosin fragment and which metabolite they tested in a fibroblast wound assay.",
  "egf": "Does epidermal growth factor (EGF) help diabetic foot ulcers heal? See why both groups in a trial received routine wound care and a spray.",
  "interferon-alfa": "How did longer follow-up change the results of a melanoma trial? Compare two reports on interferon alfa-2b after surgery and see which finding held up.",
  "epitalon": "Epitalon · Research use only. A study of night workers reported a change in a melatonin marker. Learn why 1.7 times baseline means a 70% increase.",
  "ghrp-2": "GHRP-2 · Research use only. A buffet study tracked food intake in seven men. See what the individual results add to the average change.",
  "follistatin": "An exercise study measured follistatin in older adults. Learn how to distinguish what researchers randomly assigned from what they measured afterward.",
  "leuprolide": "A study of leuprolide for endometriosis pain assigned 47 women to two groups. See how missing pain scores affect what we can learn at week 48.",
  "semax": "Semax · Research use only. A study of 52 volunteers compared resting brain signals. Learn what functional MRI can show and why memory needs a separate test.",
  "hgh": "Human growth hormone (HGH) has 191 amino acids. See how researchers tracked bone mineral content and serum IGF-I in teens with growth hormone deficiency.",
  "insulin-aspart": "Compare insulin aspart and semaglutide in SUSTAIN 11. Why does the paper report an HbA1c gap of 0.29 points when the rounded results give 0.3?",
  "insulin-glulisine": "Insulin glulisine was compared with aspart and lispro in a pump study. See how researchers distinguished HbA1c from suspected infusion set blockages.",
  "insulin-glargine": "Lantus is a brand of insulin glargine, a long-acting insulin. See how two groups had the same HbA1c drop but different blood sugar patterns around meals.",
  "dsip": "DSIP is a nine-amino-acid peptide. In a small sleep study, people fell asleep sooner but reported no change in sleep quality. What did each test measure?",
  "liraglutide": "Explore liraglutide’s peptide structure and learn how to compare heart and stroke outcomes in the LEADER trial using groups of 1,000 people.",
  "insulin-detemir": "How did insulin detemir and glargine compare at 52 weeks? See why average HbA1c alone cannot tell you how many people reached the study goal.",
  "insulin-degludec": "Did insulin degludec meet the DEVOTE trial’s safety goal? Learn why a lower percentage of cardiovascular events than with glargine leaves room for uncertainty.",
  "palifermin": "How often did severe oral mucositis occur with palifermin or placebo during intensive cancer therapy? Review the trial endpoint and the FGF7 precursor.",
  "becaplermin": "Review the PDGF-B precursor and how a phase 3 trial compared complete ulcer closure with becaplermin gel and placebo in diabetic neuropathic ulcers.",
  "interferon-beta": "Compare two reports of relapse counts in the PRISMS trial of interferon beta-1a for multiple sclerosis. See what the journal correction leaves open.",
  "lanreotide": "What does progression-free survival mean? Learn why the CLARINET trial of lanreotide counted people whose tumors stayed stable at 24 months.",
  "pasireotide": "How did an acromegaly trial compare pasireotide and octreotide? See why meeting both hormone targets differs from meeting either one alone.",
  "exenatide": "How did EXSCEL compare cardiovascular outcomes? Compare extended-release exenatide with placebo and review the limits of the composite endpoint.",
  "lixisenatide": "When did HbA1c start to fall in GetGoal Duo-2? See what changed before people added lixisenatide or insulin glulisine and what happened afterward.",
  "glucagon": "How did a crossover study compare intranasal and intramuscular glucagon? Review the glucose recovery endpoint in adults with type 1 diabetes.",
  "goserelin": "Review how a breast cancer trial measured ovarian failure at two years and which participants had complete data for the goserelin comparison.",
  "triptorelin": "How did a breast cancer trial define the return of periods after chemotherapy? See what the five-year estimates with and without triptorelin mean.",
  "histrelin": "Review the timing of menarche after histrelin implant removal in girls with central precocious puberty and see how many had a recorded date.",
  "nafarelin": "After surgery for endometriosis, how many women needed alternative therapy? Review the nafarelin and placebo groups and follow-up findings.",
  "ganirelix": "How did researchers monitor premature luteinizing hormone surges during ovarian stimulation? Review the randomized trial of ganirelix and cetrorelix.",
  "cetrorelix": "A trial of cetrorelix and ganirelix recorded no early LH surges in either group. Learn why zero observed events can still leave uncertainty about risk.",
  "cosyntropin": "Compare cortisol measurements after cosyntropin in healthy adults tested in the morning and afternoon with the endpoint in a pneumonia trial.",
  "desmopressin": "What did a 12-week trial find about nighttime urination? Review desmopressin and placebo results in women with nocturia due to nocturnal polyuria.",
  "teriparatide": "Review new vertebral fractures in trials of teriparatide for postmenopausal osteoporosis and see which fracture outcome the ACTIVE correction addressed.",
  "abaloparatide": "How did ACTIVE measure vertebral fractures with abaloparatide? See why the corrected figure on major osteoporotic fractures covers a different outcome.",
  "calcitonin": "Explore the PROOF trial of nasal salmon calcitonin in postmenopausal osteoporosis and see how researchers counted new vertebral fractures.",
  "etelcalcetide": "How did parathyroid hormone levels change with etelcalcetide? Review two trials in people receiving hemodialysis who had secondary hyperparathyroidism.",
  "teduglutide": "How did the STEPS trial define a response to teduglutide? Learn why people with short bowel syndrome had to meet a goal at both weeks 20 and 24.",
  "linaclotide": "See how two chronic constipation trials defined a response to linaclotide and compared complete spontaneous bowel movements with placebo.",
  "plecanatide": "What counted as a durable response in a 12-week plecanatide trial? Review complete spontaneous bowel movements in chronic idiopathic constipation.",
  "setmelanotide": "Compare the POMC and LEPR trials of setmelanotide and see how many participants reached the prespecified weight loss threshold at about one year.",
  "bremelanotide": "Review the cyclic structure of bremelanotide and the sexual desire scores reported in two phase 3 trials in women with hypoactive sexual desire disorder.",
  "afamelanotide": "How did researchers measure time in sunlight without pain? Compare afamelanotide with placebo in people with erythropoietic protoporphyria.",
  "igf-1": "What is IGF-1? A study of 76 children with severe IGF-1 deficiency shows why a change in growth rate during one year cannot predict final height.",
  "igf-1-lr3": "IGF-1 LR3 · Research use only. See why a larger ratio of kidney weight to body weight in guinea pigs tells us little about growth in people.",
  "igf-1-des": "IGF-1 DES · Research use only. Review the three missing N-terminal residues in a bovine IGF-I variant and the separate tracer clearance study in rats.",
  "insulin": "Explore human insulin’s two chains, the Humulin R label and why people in a crossover trial tried both regular human insulin and insulin lispro.",
  "ll-37": "Review the LL-37 peptide sequence and the HEAL trial, which found no significant difference in venous leg ulcer closure between LL-37 and placebo.",
  "tesamorelin": "Review tesamorelin’s 44-residue sequence and distinguish a rat study of diet and antiretroviral therapy from human trials measuring visceral fat.",
  "octreotide": "How long did it take for tumors to progress in PROMID? Learn why the difference between octreotide and placebo medians cannot predict one person’s gain.",
  "epo": "Erythropoietin (EPO) helps the body make red blood cells. Why did the CHOIR trial compare two hemoglobin targets in people with kidney disease?",
  "filgrastim": "Filgrastim helps make infection-fighting white blood cells. Learn why a chemotherapy trial reported different patient counts for safety and effectiveness.",
  "insulin-lispro": "Insulin lispro (Humalog) is a rapid-acting insulin. Learn how it lowers blood sugar and why a trial reported an average of 6.4 low blood sugar episodes.",
  "darbepoetin": "Darbepoetin alfa helps the body make red blood cells. Compare transfusions and strokes in the TREAT trial of people with anemia and kidney disease.",
  "pegfilgrastim": "Pegfilgrastim links filgrastim to polyethylene glycol. A breast cancer trial measured febrile neutropenia during docetaxel chemotherapy.",
  "sermorelin": "Explore sermorelin’s amidated 29-residue sequence. Compare growth hormone release in bovine pituitary cells with height velocity in a pediatric study.",
  "dulaglutide": "Dulaglutide (Trulicity) is a GLP-1 receptor agonist. See how the REWIND trial combined three outcomes and what its results tell us about stroke.",
  "oxytocin": "How did CHAMPION compare oxytocin and carbetocin after childbirth? Learn why a result combining blood loss and extra medicine counts each person once.",
  "cjc-1295": "CJC-1295 · Research use only. Compare growth hormone measurements in rats with hormone responses in placebo-controlled studies of healthy adults.",
  "ipamorelin": "Ipamorelin · Research use only. Why did a 7.3-hour difference in time to tolerate a meal after bowel surgery leave researchers uncertain?",
  "hexarelin": "Hexarelin · Research use only. A study of seven volunteers tracked growth hormone and brain waves. Did higher hormone levels mean deeper sleep?",
  "aod-9604": "AOD-9604 · Research use only. Examine the disulfide bridge, a mouse body fat study and why human IGF-1 measurements cannot establish weight loss.",
  "hgh-fragment-176-191": "hGH fragment 176–191 · Research use only. Count the 16 amino acids in this fragment and see what a study of synthetic growth hormone fragments found in rats.",
  "kisspeptin-10": "Kisspeptin-10 · Research use only. Explore the amidated sequence, studies in cultured cells and luteinizing hormone responses in men and women.",
  "melanotan-ii": "Melanotan II · Research use only. Review its cyclic structure, temperature measurements in mice and a phase 1 pigmentation study in three volunteers.",
  "thymosin-alpha-1": "Thymosin alpha-1 · Research use only. Learn how to read the confidence interval for 28-day mortality in the TESTS trial of adults with sepsis.",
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
