import { regulatoryClaims } from "./regulatory-claims";
import { architectureClaims } from "./architecture-claims";
import { structuralClaims } from "./structural-provenance";
import { additionalStudies, humanClaim, humanStudies } from "./human-studies";
import type { CatalogEntry, Claim, Compound } from "./compound";

// Fixed date of the catalog metadata audit. A review does not mark every
// passage checked. Individual verified passages carry their own checkedOn.
export const catalogReview = "2026-12-12";

function paper(
  tier: "clinical" | "preclinical",
  pmid: number,
  source: string,
  date: string,
  text: string,
  limitation?: string,
): Claim {
  return {
    id: `pmid-${pmid}`, tier, text, limitation, date,
    source: `${source}. PMID ${pmid}.`,
    url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`,
    checkedOn: catalogReview,
    scope: "Study abstract",
  };
}

function structure(id: string, cid: number, sequence: string, text: string): Claim {
  return {
    id, sequence, text, tier: "reference",
    source: `PubChem CID ${cid}. Registry lookup.`,
    url: `https://pubchem.ncbi.nlm.nih.gov/compound/${cid}`,
    checkedOn: catalogReview, date: catalogReview,
  };
}

const ghrpStudy = (name: string) => paper("preclinical", 9096259, "Cheng et al., Life Sciences", "1997",
  `In primary rat pituitary cells, ${name} and growth hormone-releasing factor acted synergistically on growth hormone release.`);

const surpass = paper("clinical", 34170647, "Frías et al., NEJM, SURPASS-2", "2021-06-25",
  "In the open-label SURPASS-2 trial in adults with type 2 diabetes, mean HbA1c declined more in each tirzepatide arm than in the semaglutide arm at 40 weeks.",
  "The comparison covers the regimens and glycemic endpoint studied in SURPASS-2. It cannot rank the compounds for other populations or outcomes.");

function checkedStudy(pmid: number, source: string, date: string, text: string, limitation: string, checkedOn = "2026-12-14"): Claim {
  const claim = paper("clinical", pmid, source, date, text, limitation);
  return {
    ...claim,
    checkedOn,
    locator: { label: "Study abstract", url: claim.url + "#abstract" },
  };
}

const surmount5 = checkedStudy(40353578, "Aronne et al., NEJM, SURMOUNT-5", "2025-05-11",
  "SURMOUNT-5 randomly assigned 751 adults with obesity without type 2 diabetes to tirzepatide or semaglutide. At 72 weeks, estimated mean body weight fell by 20.2% with tirzepatide (95% CI, 19.1% to 21.4%) and 13.7% with semaglutide (95% CI, 12.6% to 14.9%).",
  "Participants and investigators knew the treatment assignments. These group averages describe weight change at week 72 and cannot predict an individual outcome. Eli Lilly funded the trial.",
  "2026-12-16");

const acromegalyTrial = checkedStudy(24423324, "Colao et al., JCEM", "2014-01-13",
  "In a randomized trial of 358 patients with acromegaly, 31.3% on long-acting pasireotide and 19.2% on long-acting octreotide had normal IGF-1 and growth hormone below 2.5 μg/L at month 12. The proportions with normal IGF-1 regardless of growth hormone were 38.6% and 23.6%, respectively.",
  "Participants had no prior medical therapy for acromegaly. Hyperglycemia-related adverse events occurred in 57.3% with pasireotide and 21.7% with octreotide.",
  "2026-12-15");

const cjcHormones = checkedStudy(16352683, "Teichman et al., JCEM", "2005-12-13",
  "In placebo-controlled studies of healthy adults, mean plasma growth hormone rose for at least six days after a single exposure to CJC-1295. Mean plasma IGF-1 rose to 1.5 to 3 times baseline for 9 to 11 days.",
  "The investigators measured IGF-1 as a marker. These results apply to the long-acting analog studied and cannot establish outcomes for peptides described as “without DAC”.", "2026-12-16");

const sustain11 = checkedStudy(35546450, "Kellerer et al., Diabetes Obesity and Metabolism, SUSTAIN 11", "2022-06-29",
  "In SUSTAIN 11, 1,748 adults with type 2 diabetes continued optimized insulin glargine and metformin. At 52 weeks, mean HbA1c fell by 1.5 percentage points with added semaglutide and 1.2 points with added insulin aspart.",
  "Both groups continued basal insulin. The trial compared add-on treatments.");

const surpass3 = checkedStudy(34370970, "Ludvik et al., Lancet, SURPASS-3", "2021-08-06",
  "In SURPASS-3, mean HbA1c fell by 1.93 to 2.37 percentage points across three tirzepatide groups and by 1.34 points with insulin degludec at week 52 in adults with type 2 diabetes.",
  "Participants took metformin with or without an SGLT2 inhibitor. The range describes the three group means.");

const surpass6 = checkedStudy(37786396, "Rosenstock et al., JAMA, SURPASS-6", "2023-11-01",
  "In SURPASS-6, adults with type 2 diabetes added tirzepatide or insulin lispro to insulin glargine. At 52 weeks, estimated mean HbA1c fell by 2.1 percentage points across the pooled tirzepatide groups and 1.1 points with lispro.",
  "The pooled estimate combines the tirzepatide groups. Both groups received basal insulin.", "2026-12-15");

const devote = paper("clinical", 28605603, "Marso et al., NEJM, DEVOTE", "2017-06-12",
  "In DEVOTE, a first major cardiovascular event occurred in 8.5% of participants assigned to insulin degludec and 9.3% assigned to insulin glargine (hazard ratio 0.91, 95% CI 0.78–1.06).",
  "The trial met its prespecified noninferiority criterion in adults with type 2 diabetes at high cardiovascular risk. The confidence interval includes 1, so these results do not establish superiority.");

const connectivityStudy = checkedStudy(32342318, "Panikratova et al., Doklady Biological Sciences", "2020-04-27",
  "A resting-state MRI study of 52 healthy participants reported differences in connectivity between the right amygdala and right temporal cortex across Selank, Semax and placebo conditions.",
  "These scans do not measure changes in anxiety symptoms.", "2026-12-16");

const antagonistTrial = checkedStudy(16009165, "Wilcox et al., Fertility and Sterility", "2005-07",
  "In an open-label randomized trial of 185 participants undergoing ovarian stimulation, investigators observed no premature luteinizing hormone surges in either the cetrorelix or ganirelix group.",
  "The result applies to the stimulation protocols studied. Zero observed surges in both groups cannot establish equivalent pregnancy rates.", "2026-12-16");

const detemirTrial = paper("clinical", 18204830, "Rosenstock et al., Diabetologia", "2008-01-16",
  "In a 52-week trial in type 2 diabetes, mean HbA1c fell from 8.6% to 7.2% with insulin detemir and to 7.1% with insulin glargine.",
  "The between-group difference was not statistically significant. This glycemic endpoint cannot establish a difference in cardiovascular events.");

const activeTrial = paper("clinical", 27533157, "Miller et al., JAMA", "2016-08",
  "In ACTIVE, postmenopausal women with osteoporosis in both the abaloparatide and open-label teriparatide arms had fewer new morphometric vertebral fractures over 18 months than those receiving placebo.",
  "The primary comparison was with placebo. The presence of an open-label teriparatide arm does not establish superiority over teriparatide.");

const pumpTrial = paper("clinical", 21457066, "van Bon et al., Diabetes Technol Ther", "2011-04-02",
  "In a crossover study of people with type 1 diabetes using pumps, investigators found no difference in endpoint HbA1c across the insulin aspart, glulisine and lispro periods.",
  "HbA1c was a separate outcome from the primary endpoint of unexplained hyperglycemia or perceived infusion set occlusion. A nonsignificant difference does not prove equivalence.");

const cagrilintideTrial = checkedStudy(34798060, "Lau et al., The Lancet", "2021-11-16",
  "In a phase 2 trial of 706 adults without diabetes, the analysis assuming adherence estimated mean weight reductions of 6.0–10.8% across cagrilintide groups and 3.0% with placebo at week 26. The highest cagrilintide group averaged 10.8% versus 9.0% with liraglutide.",
  "Participants and investigators could distinguish the active treatments. These results concern cagrilintide alone and cannot establish the effect of combining it with semaglutide.");

const retatrutideDiabetesTrial = checkedStudy(37385280, "Rosenstock et al., The Lancet", "2023-06-26",
  "The phase 2 trial enrolled 281 adults with type 2 diabetes. Estimated mean HbA1c declines at week 24 ranged from 0.43 to 2.02 percentage points across six retatrutide groups, compared with 1.41 points for dulaglutide and 0.01 for placebo.",
  "The efficacy analysis included 275 participants. The range describes group means and the comparison with dulaglutide varied across groups.");

const mazdutideDiabetesTrial = checkedStudy(37943529, "Zhang et al., Diabetes Care", "2024-01-01",
  "In a randomized phase 2 trial in Chinese adults with type 2 diabetes, mean HbA1c fell by 1.41 to 1.67 percentage points across three mazdutide groups at week 20. It fell by 1.35 points with dulaglutide and rose by 0.03 points with placebo.",
  "The dulaglutide arm was open-label. The reported significance tests for HbA1c compared mazdutide with placebo.");

const survodutideDiabetesTrial = checkedStudy(38095657, "Blüher et al., Diabetologia", "2023-12-14",
  "A phase 2 trial randomized 413 adults with type 2 diabetes taking metformin. At week 16, adjusted mean HbA1c declines ranged from 0.91 to 1.71 percentage points across six survodutide groups. The semaglutide group averaged a 1.47 point decline.",
  "The semaglutide arm was open-label. Similar group means alone cannot establish equivalence.", "2026-12-15");

const award4 = checkedStudy(26009229, "Blonde et al., The Lancet, AWARD-4", "2015-05",
  "AWARD-4 randomized 884 people with type 2 diabetes. At week 26, adjusted mean HbA1c fell by 1.64 and 1.59 percentage points in the two dulaglutide groups and by 1.41 points with insulin glargine.",
  "All groups received mealtime insulin lispro. The study compared dulaglutide with glargine on that shared background.");

const award6 = checkedStudy(25018121, "Dungan et al., The Lancet, AWARD-6", "2014-07-10",
  "In AWARD-6, 599 participants with type 2 diabetes taking metformin entered an open-label randomized trial. At week 26, estimated mean HbA1c declined by 1.42 percentage points with dulaglutide and 1.36 with liraglutide.",
  "Dulaglutide met the noninferiority criterion for HbA1c. The confidence interval for the difference included zero, so the trial did not establish superiority.");

const lead5 = checkedStudy(19688338, "Russell-Jones et al., Diabetologia, LEAD-5", "2009-08-14",
  "In LEAD-5, mean HbA1c fell by 1.33 percentage points with liraglutide and 1.09 points with insulin glargine over 26 weeks in people with type 2 diabetes.",
  "Participants also received metformin and glimepiride. The result applies to those combinations.");

const beginAddOn = checkedStudy(24443830, "Mathieu et al., Diabetes, Obesity and Metabolism", "2014-02-11",
  "After 104 weeks on insulin degludec and metformin, 177 participants with HbA1c of at least 7% entered a randomized comparison. Over 26 weeks, HbA1c fell by 0.74 percentage points with added liraglutide and 0.39 with added insulin aspart.",
  "Both randomized groups continued degludec and metformin. Participants already below 7% entered a separate observational group.");

const detemirAddOn = checkedStudy(23746555, "Rosenstock et al., Journal of Diabetes and Its Complications", "2013-06-06",
  "After 12 weeks of liraglutide with metformin, 323 participants with HbA1c of at least 7% entered a randomized comparison. Over the next 52 weeks, HbA1c fell by 0.50 percentage points with added detemir and rose by 0.01 points without it.",
  "Both groups continued liraglutide and metformin. Participants already below the threshold continued in an observational group.");

const getGoalX = checkedStudy(23698396, "Rosenstock et al., Diabetes Care, GetGoal-X", "2013-05-22",
  "In GetGoal-X, adults with type 2 diabetes taking metformin had estimated mean HbA1c declines of 0.79 percentage points with lixisenatide and 0.96 with exenatide at week 24. The difference was 0.17 points (95% CI 0.033 to 0.297).",
  "The upper confidence limit fell below the noninferiority margin of 0.4 percentage points. The open-label trial assessed glucose control.");

const getGoalDuo2 = checkedStudy(27222510, "Rosenstock et al., Diabetes Care, GetGoal Duo-2", "2016-05-23",
  "In GetGoal Duo-2, mean HbA1c fell from 8.5% to 7.9% during 12 weeks of glargine optimization. After another 26 weeks, it reached 7.2% with added lixisenatide and 7.2% and 7.0% in the two glulisine groups.",
  "All groups continued insulin glargine. The initial decline preceded randomization to the additional treatments.");

const exenatideDetemir = checkedStudy(23275363, "Davies et al., Diabetes Care", "2012-12-28",
  "The 26-week trial in type 2 diabetes required HbA1c of 7.0% or less and weight loss of at least 1 kg. Both targets were met by 44.1% of the exenatide group and 11.4% of the detemir group.",
  "The primary outcome required both targets. The percentages cannot establish how many participants met either target alone.");

const exenatideGlargine = checkedStudy(16230722, "Heine et al., Annals of Internal Medicine", "2005-10",
  "In a randomized trial in type 2 diabetes, mean HbA1c fell by 1.11 percentage points with both exenatide and glargine over 26 weeks. Exenatide reduced postmeal glucose excursions more, while glargine reduced fasting glucose more.",
  "Participants took metformin and a sulfonylurea. Matching rounded HbA1c changes can conceal differences across the day.");

const exenatideLispro = checkedStudy(25011946, "Diamant et al., Diabetes Care", "2014-07-10",
  "In a randomized trial of 627 people with type 2 diabetes, mean HbA1c fell by 1.13 percentage points with added exenatide and 1.10 with added lispro after 30 weeks. Exenatide met the noninferiority criterion.",
  "Both groups continued glargine and metformin after a 12-week insulin optimization period.");

const aspartAdiponectin = checkedStudy(23512415, "Herrmann et al., Exp Clin Endocrinol Diabetes", "2013-03-19",
  "In a 24-month randomized study of 29 people with type 2 diabetes, serum adiponectin declined over time. Researchers found no difference in that decline between the insulin aspart and regular human insulin groups.",
  "Adiponectin was a measured marker. Participants in both groups could also receive detemir.", "2026-12-16");

const basalInsulinRatio = checkedStudy(27150701, "Makino et al., Diabetic Medicine", "2016-05-30",
  "In a crossover study of 32 people with type 2 diabetes, the leptin-to-adiponectin ratio rose significantly during glargine treatment. Researchers found no significant rise during detemir treatment.",
  "Participants switched treatments without a washout period. A ratio alone cannot identify how each protein concentration changed.", "2026-12-16");

const detemirMarkers = checkedStudy(21593292, "Zachariah et al., Diabetes Care", "2011-05-18",
  "In a crossover trial of 23 people with type 1 diabetes, leptin was lower and resistin higher after 16 weeks with detemir than after 16 weeks with NPH insulin. Energy intake was also lower with detemir.",
  "Participants used insulin aspart in both periods. The biomarker differences cannot establish what caused the change in energy intake.", "2026-12-16");

const fgf21GlargineCase = checkedStudy(27212224, "Murakami et al., Tohoku J Exp Med", "2016-06",
  "A case report described a 24-year-old woman with mitochondrial diabetes. Her elevated serum FGF21 level fell as glucose control improved during 14 weeks of observation after liraglutide was added to insulin glargine.",
  "A single case cannot separate the effects of the two treatments or establish a typical FGF21 response.", "2026-12-16");

const fgf21Combination = checkedStudy(35723225, "Samms et al., Am J Physiol Endocrinol Metab", "2022-06-20",
  "Researchers randomized 46 people with type 2 diabetes to two treatment combinations. After three years, fasting total and bioactive FGF21 fell in the group receiving metformin, pioglitazone and exenatide.",
  "The other group received metformin, insulin and glipizide. The comparison cannot isolate the contribution of exenatide.", "2026-12-16");

const fgf21Glucagon = checkedStudy(38631460, "Richter et al., Metabolism", "2024-04-16",
  "In participants with overweight, plasma FGF21 did not increase after glucagon stimulation when insulin levels stayed constant. The finding applied both with and without metabolic dysfunction-associated steatotic liver disease.",
  "The result concerns FGF21 under controlled insulin conditions. It cannot establish how quickly blood glucose recovers after hypoglycemia.", "2026-12-16");

const tesamorelinPooled = checkedStudy(20554713, "Falutz et al., JCEM", "2010-06-16",
  "Two phase 3 trials randomized 806 adults with HIV and excess abdominal fat. At 26 weeks, mean visceral fat area on CT changed by −24 cm² with tesamorelin and +2 cm² with placebo. Mean IGF-1 changed by +108 and −7 ng/mL, respectively.",
  "The trials measured IGF-1 as a marker. The visceral fat result cannot establish general weight-loss efficacy.");

const boneBiopsies = checkedStudy(33618074, "Fratzl-Zelman et al., Bone", "2021-02-20",
  "Among 11 patients with WNT1 or PLS3 mutations, six had repeat biopsies after 24 months of teriparatide treatment. The investigators reported increased FGF23 expression in trabecular bone.",
  "This tissue finding in a small genetic subgroup cannot establish changes in circulating FGF23 or fracture risk.", "2026-12-16");

const lisproCrossover = checkedStudy(9000704, "Anderson et al., Diabetes", "1997-02",
  "In a six-month randomized crossover trial of 1,008 people with insulin-dependent diabetes, participants averaged 6.4 hypoglycemic episodes per 30 days with insulin lispro and 7.2 with regular human insulin.",
  "The trial was open-label and the timing relative to meals differed between groups. The rates include episodes with and without symptoms.", "2026-12-16");

const studies: Record<string, Claim[]> = {
  insulin: [lisproCrossover],
  fgf23: [
    boneBiopsies,
    { ...checkedStudy(37991698, "Baroncelli et al., J Endocrinol Invest", "2023-11-22",
      "In 282 healthy participants, mean plasma intact FGF23 was higher in infants than in prepubertal and postpubertal groups.",
      "These measurements depend on the assay and developmental stage. Group averages cannot define a diagnostic threshold.", "2026-12-16"),
      locator: { label: "Table 1", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10965647/#Tab1" }, scope: "Table 1, healthy participants" },
  ],
  fgf21: [fgf21GlargineCase, fgf21Combination, fgf21Glucagon],
  adiponectin: [
    aspartAdiponectin, basalInsulinRatio,
    { ...detemirMarkers,
      text: "Researchers found no significant difference in fasting adiponectin between the two 16-week insulin periods in a crossover study of 23 people with type 1 diabetes.",
      limitation: "Adiponectin was a secondary measurement. A nonsignificant result cannot establish that the insulins have identical effects.",
      locator: { label: "Table 2", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3120205/#T2" }, scope: "Table 2, fasting adiponectin" },
  ],
  leptin: [basalInsulinRatio, detemirMarkers],
  resistin: [detemirMarkers],
  liraglutide: [
    {
      id: "liraglutide-identity", tier: "reference", date: "2026-08-11", checkedOn: "2026-12-25",
      source: "NCATS GSRS, liraglutide, UNII 839I73S42A. Record last edited.",
      url: "https://gsrs.ncats.nih.gov/api/v1/substances/ffb2caed-281a-46db-acd9-06944dcec5e6?view=full",
      scope: "Protein subunit 1 and its structural modification",
      sequence: "His-Ala-Glu-Gly-Thr-Phe-Thr-Ser-Asp-Val-Ser-Ser-Tyr-Leu-Glu-Gly-Gln-Ala-Ala-Lys-Glu-Phe-Ile-Ala-Trp-Leu-Val-Arg-Gly-Arg-Gly",
      text: "Liraglutide carries a palmitoyl group through a glutamic acid linker on Lys20 of the 31-residue chain (Lys26 in GLP-1 numbering).",
    },
    cagrilintideTrial, award6, lead5, beginAddOn, detemirAddOn, fgf21GlargineCase,
  ],
  leuprolide: [
    {
      id: "leuprolide-identity", tier: "reference", date: "2026-08-11", checkedOn: "2026-12-25",
      source: "NCATS GSRS, leuprolide, UNII EFY6W0M8TG. Record last edited.",
      url: "https://gsrs.ncats.nih.gov/api/v1/substances/105f0ac9-a55c-4d1e-bdae-9f01145a039a?view=full",
      scope: "Structure, molecular formula, molecular weight and systematic name",
      text: "Recorded in GSRS under UNII EFY6W0M8TG, molecular formula C59H84N16O12, molecular weight 1209.4 g/mol. The systematic name places D-leucine at position 6 and ends in an N-ethyl prolinamide.",
      summary: "GSRS lists leuprolide under UNII EFY6W0M8TG with the formula C59H84N16O12 and a molecular weight of 1209.4 g/mol. These values describe the free base, while the Lupron Depot label covers leuprolide acetate. The systematic name places D-leucine at position 6 and ends in an N-ethyl prolinamide.",
      limitation: "The formula and mass describe the free base. The Lupron Depot label covers leuprolide acetate.",
    },
  ],
  dulaglutide: [retatrutideDiabetesTrial, mazdutideDiabetesTrial, award4, award6],
  "hgh": [
    checkedStudy(12679453, "Drake et al., JCEM", "2003-04",
      "After one year, median whole-body bone mineral content increased by 6.0% with continued growth hormone and 2.4% after stopping. The difference between groups was not statistically significant (P = 0.074).",
      "The study measured bone mineral content in adolescents with severe growth hormone deficiency. It did not measure fracture prevention.", "2026-12-16"),
    checkedStudy(15292323, "Carroll et al., J Clin Endocrinol Metab", "2004-08",
      "In 24 adolescents with growth hormone deficiency, mean serum IGF-I Z scores fell after growth hormone cessation and remained stable in those continuing replacement.",
      "The study followed adolescents with established deficiency for one year. The measurement cannot establish a benefit in healthy adults.", "2026-12-16"),
  ],
  "insulin-glulisine": [
    pumpTrial,
    getGoalDuo2,
  ],
  "insulin-detemir": [
    detemirTrial,
    detemirAddOn,
    exenatideDetemir,
    basalInsulinRatio, detemirMarkers, aspartAdiponectin,
  ],
  "lanreotide": [
    paper("clinical", 25014687, "Caplin et al., N Engl J Med", "2014-07",
      "In the CLARINET trial of advanced enteropancreatic neuroendocrine tumors, lanreotide prolonged progression-free survival compared with placebo (hazard ratio for progression or death 0.47).",
      "The composite endpoint includes disease progression. It cannot by itself establish longer overall survival."),
  ],
  octreotide: [acromegalyTrial],
  "pasireotide": [
    acromegalyTrial,
    paper("clinical", 22397653, "Colao et al., N Engl J Med", "2012-03",
      "In a phase 3 study of Cushing’s disease, median urinary free cortisol fell by approximately 50% by month two in both pasireotide groups.",
      "This was a comparison between two active groups. The median change does not describe how many participants reached normal cortisol levels."),
  ],
  "exenatide": [
    paper("clinical", 28910237, "Holman et al., N Engl J Med", "2017-09-14",
      "In EXSCEL, the primary cardiovascular composite occurred in 11.4% of participants assigned to extended-release exenatide and 12.2% assigned to placebo.",
      "The difference did not reach statistical significance for superiority. The study concerned a specific formulation in type 2 diabetes."),
    getGoalX, exenatideDetemir, exenatideGlargine, exenatideLispro, fgf21Combination,
  ],
  "lixisenatide": [
    paper("clinical", 26630143, "Pfeffer et al., N Engl J Med", "2015-12",
      "In ELIXA, the cardiovascular composite occurred in 13.4% of participants assigned to lixisenatide and 13.2% assigned to placebo (hazard ratio 1.02, 95% CI 0.89–1.17).",
      "The trial enrolled people with type 2 diabetes after a recent acute coronary event. It met the noninferiority criterion without demonstrating superiority."),
    getGoalX, getGoalDuo2,
  ],
  "glucagon": [
    paper("clinical", 26681725, "Rickels et al., Diabetes Care", "2015-12-17",
      "In 75 adults with type 1 diabetes and experimentally induced hypoglycemia, 98.7% of intranasal glucagon visits and 100% of intramuscular glucagon visits met the study’s glucose recovery criterion within 30 minutes.",
      "This crossover study measured glucose recovery under controlled conditions. It did not assess outcomes in community emergencies."),
    fgf21Glucagon,
  ],
  "goserelin": [
    paper("clinical", 25738668, "Moore et al., N Engl J Med", "2015-03",
      "Among 135 participants with complete endpoint data in a breast cancer trial, ovarian failure at two years occurred in 8% with goserelin plus chemotherapy and 22% with chemotherapy alone.",
      "Missing endpoint data limit interpretation. The definition combined menstrual history and follicle-stimulating hormone levels and did not measure pregnancy."),
  ],
  "triptorelin": [
    checkedStudy(26720025, "Lambertini et al., JAMA", "2015-12",
      "Among premenopausal women with breast cancer, estimated cumulative menstrual resumption at five years was 72.6% with triptorelin plus chemotherapy and 64.0% with chemotherapy alone.",
      "Menstrual resumption and pregnancy are separate outcomes. The trial found no statistically significant difference in pregnancy rates.", "2026-12-16"),
  ],
  "histrelin": [
    { ...paper("clinical", 24433825, "Fisher et al., J Pediatr", "2014-01-14",
      "In a follow-up study, 26 of 30 girls with central precocious puberty reached menarche after histrelin implant removal. The 24 with known dates averaged 12.75 months.",
      "Follow-up varied. This average cannot predict timing for an individual."),
      checkedOn: "2026-12-16", scope: "Results · Time to Menarche in Girls with and without CPP",
      locator: { label: "Results · Time to menarche", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4096830/#S8" },
    },
  ],
  "nafarelin": [
    checkedStudy(9389816, "Hornstein et al., Fertility and Sterility", "1997-11",
      "After surgery for endometriosis, 15 of 49 women in the nafarelin group and 25 of 44 in the placebo group required alternative therapy during follow-up.",
      "The trial enrolled 109 women. The abstract gives these proportions for 93 women and does not specify a common cutoff for the counts.", "2026-12-16"),
    checkedStudy(16038370, "Cheng et al., J Chin Med Assoc", "2005-07",
      "In a randomized study of endometriosis, investigators found no significant difference in total symptom severity scores between nafarelin and danazol at 90 or 180 days.",
      "The measured scores do not establish equivalence or describe long-term recurrence.", "2026-12-16"),
  ],
  "cosyntropin": [
    checkedStudy(30256074, "Abu-Ahmad et al., Minerva Endocrinologica", "2018-09-24",
      "In 13 healthy adults, mean serum cortisol 30 minutes after cosyntropin was 21.33 μg/dL in morning tests and 21.08 μg/dL in afternoon tests.",
      "The difference was not statistically significant (P = 0.782). This study cannot establish diagnostic accuracy in people with suspected adrenal insufficiency.", "2026-12-16"),
    checkedStudy(30485501, "Blum et al., Clin Endocrinol (Oxf)", "2019-01-09",
      "In a secondary analysis of 635 patients hospitalized with community-acquired pneumonia, neither baseline cortisol nor the cortisol response to cosyntropin predicted the effect of prednisone on time to clinical stability.",
      "The analysis assessed prediction of a treatment response. It did not evaluate diagnostic accuracy for adrenal insufficiency.", "2026-12-16"),
  ],
  "desmopressin": [
    checkedStudy(31397969, "Yamaguchi et al., Low Urin Tract Symptoms", "2019-08-09",
      "In a 12-week Japanese phase 3 study of 190 women with nocturia due to nocturnal polyuria, the change in nocturnal void count with desmopressin did not differ significantly from placebo (P = 0.0975). Desmopressin significantly prolonged time to first awakening to void compared with placebo (P = 0.0257).",
      "The primary endpoint was the change in nighttime void count. Time to first awakening was a separate endpoint.", "2026-12-15"),
  ],
  "teriparatide": [
    paper("clinical", 11346808, "Neer et al., N Engl J Med", "2001-05",
      "In a placebo-controlled trial in postmenopausal women with osteoporosis, new vertebral fractures occurred in 5% and 4% of the two parathyroid hormone (1–34) groups and 14% of the placebo group.",
      "These rates concern vertebral fractures in the studied population. This study did not compare teriparatide with abaloparatide."),
    activeTrial,
    boneBiopsies,
  ],
  "abaloparatide": [
    activeTrial,
    {
      id: "abaloparatide-tymlos", tier: "reference", date: "2026-08-11", checkedOn: "2026-12-15",
      source: "Tymlos prescribing information, SPL version 19. Sections 11 and 12.1.",
      url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=712143d9-e21e-4013-bb3b-3426a21060a8&version=19",
      scope: "Description and mechanism of action",
      text: "Abaloparatide is a synthetic analog of human parathyroid hormone-related peptide, PTHrP(1–34), containing 34 residues. It activates the PTH1 receptor and stimulates new bone formation through osteoblast activity.",
    },
  ],
  "calcitonin": [
    paper("clinical", 10996576, "Chesnut et al., Am J Med", "2000-09",
      "In the PROOF trial of postmenopausal women with osteoporosis, one nasal salmon calcitonin arm recorded 51 new vertebral fracture cases among 287 participants versus 70 among 270 with placebo.",
      "The estimate describes one study arm. Of 1,108 participants with follow-up radiographs, 511 completed five years."),
  ],
  "etelcalcetide": [
    checkedStudy(28097355, "Block et al., JAMA", "2017-01",
      "Two randomized trials measured parathyroid hormone (PTH) in people receiving hemodialysis who had secondary hyperparathyroidism. In trial A, mean PTH during weeks 20–27 was 384 pg/mL with etelcalcetide and 897 pg/mL with placebo. In trial B, the corresponding means were 363 and 960 pg/mL.",
      "This biochemical endpoint cannot establish a difference in fracture risk.", "2026-12-16"),
    {
      id: "etelcalcetide-mechanism", tier: "reference", date: "2026-03-08", checkedOn: "2026-12-15",
      source: "Parsabiv prescribing information, SPL version 15. Section 12.1.",
      url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=cd270093-c6a8-4596-a4ab-e6aa0a2c8a0c&version=15",
      scope: "Mechanism of action",
      text: "Etelcalcetide enhances activation of the calcium-sensing receptor by extracellular calcium. Activation of this receptor on parathyroid chief cells reduces parathyroid hormone secretion.",
    },
  ],
  "teduglutide": [
    paper("clinical", 22982184, "Jeppesen et al., Gastroenterology", "2012-09-11",
      "At week 24 in a short bowel syndrome trial, mean weekly parenteral support volume fell by 4.4 liters with teduglutide and 2.3 liters with placebo.",
      "A decrease in mean volume does not establish independence from parenteral support."),
    {
      id: "teduglutide-mechanism", tier: "reference", date: "2026-12-01", checkedOn: "2026-12-15",
      source: "Gattex prescribing information, SPL version 22. Section 12.1.",
      url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=66b69c1e-b25c-44d3-b5ff-1c1de9a516fa&version=22",
      scope: "Mechanism of action",
      text: "Teduglutide is an analog of human GLP-2 that binds GLP-2 receptors on intestinal cells including enteroendocrine cells and enteric neurons.",
    },
  ],
  "linaclotide": [
    paper("clinical", 21830967, "Lembo et al., N Engl J Med", "2011-08",
      "In two chronic constipation trials, more participants in each linaclotide group than in the placebo group met the complete spontaneous bowel movement endpoint in at least nine of twelve weeks.",
      "The endpoint required both a minimum weekly frequency and an increase from baseline. It cannot establish a comparative effect against plecanatide."),
    {
      id: "linaclotide-mechanism", tier: "reference", date: "2026-10-09", checkedOn: "2026-12-15",
      source: "Linzess prescribing information, SPL version 40. Section 12.1.",
      url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=09beda19-56d6-4a56-afdc-9a77b70b2ef3&version=40",
      scope: "Mechanism of action",
      text: "Linaclotide activates guanylate cyclase-C on the intestinal lining. This promotes chloride and bicarbonate secretion into the intestine, increasing intestinal fluid and accelerating transit.",
    },
  ],
  "plecanatide": [
    paper("clinical", 28169285, "Miner et al., Am J Gastroenterol", "2017-02-07",
      "In a 12-week trial of chronic idiopathic constipation, 21.0% and 19.5% of the two plecanatide groups met the durable complete spontaneous bowel movement response criterion versus 10.2% with placebo.",
      "These percentages depend on the trial definition of durable response. They cannot establish superiority to another peptide."),
    {
      id: "plecanatide-mechanism", tier: "reference", date: "2024-04-04", checkedOn: "2026-12-15",
      source: "Trulance prescribing information, SPL version 15. Section 12.1.",
      url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=fe2895bf-71a6-493a-b0ca-e06b2dfefc82&version=15",
      scope: "Mechanism of action",
      text: "Plecanatide is a structural analog of human uroguanylin. It activates guanylate cyclase-C on the intestinal lining and promotes chloride and bicarbonate secretion into the intestine.",
    },
  ],
  "hgh-fragment-176-191": [
    {
      id: "hgh-fragment-176-191-sequence",
      tier: "reference",
      sequence: "Phe-Leu-Arg-Ile-Val-Gln-Cys-Arg-Ser-Val-Glu-Gly-Ser-Cys-Gly-Phe",
      text:
        "Residues 176–191 of mature human somatotropin (UniProtKB P01241, 191-residue mature chain) are Phe-Leu-Arg-Ile-Val-Gln-Cys-Arg-Ser-Val-Glu-Gly-Ser-Cys-Gly-Phe. PubChem records this fragment as CID 16131230, titled Somatotropin (176-191); its formula C78H123N23O22S2 corresponds to the oxidized form carrying the intramolecular disulfide between the two cysteines, which pair as Cys182–Cys189 in the native protein.",
      limitation: "The registry sequence identifies the fragment. It records no human outcome, and it does not describe the modified analog AOD-9604.",
      source: "UniProtKB P01241 (SOMA_HUMAN). Registry lookup.",
      url: "https://www.uniprot.org/uniprotkb/P01241/entry",
      checkedOn: catalogReview,
      date: catalogReview,
    },
    paper("preclinical", 645904, "Ng et al., Am J Physiol", "1978-05",
      "In normal rats, the synthetic peptide corresponding to residues 176–191 of human growth hormone produced a brief rise in blood glucose.",
      "The authors studied a sequence-defined fragment in rats. This result cannot establish a human weight outcome or be assigned to the modified analog AOD-9604."),
  ],
  "dsip": [
    checkedStudy(3622582, "Schneider-Helmert, Eur Neurol", "1987",
      "A double-blind study in 14 middle-aged participants with chronic insomnia reported improved nighttime sleep during DSIP exposure.",
      "The small sample and short observation period cannot establish sustained improvement in chronic insomnia.", "2026-12-16"),
    checkedStudy(1299794, "Bes et al., Neuropsychobiology", "1992",
      "In a double-blind study of 16 people with chronic insomnia, sleep recordings showed higher sleep efficiency and shorter time to fall asleep with DSIP than with placebo. Participants reported no change in sleep quality.",
      "The authors described the effects as weak and partly attributable to a possible chance change in the placebo group. They considered a major short-term benefit unlikely.", "2026-12-16"),
  ],
  cetrorelix: [
    antagonistTrial,
    checkedStudy(18054932, "Lee et al., Fertility and Sterility", "2007-12-11",
      "In a randomized ovarian stimulation study, 6 of 31 patients with added cetrorelix and 13 of 30 without it had a premature luteinizing hormone surge.",
      "This study used letrozole and gonadotropins in both groups. It cannot establish a difference between cetrorelix and ganirelix.", "2026-12-16"),
  ],
  ganirelix: [
    antagonistTrial,
    checkedStudy(16361296, "Lambalk et al., Human Reproduction", "2005-12-16",
      "During stimulated insemination cycles, 4 of 103 women assigned to ganirelix and 28 of 100 assigned to placebo had a premature luteinizing hormone rise.",
      "The counts include rises before treatment began. Ongoing pregnancy rates per attempt were 12.6% and 12.0%, respectively.", "2026-12-16"),
  ],
  "igf-1": [
    checkedStudy(17192294, "Chernausek et al., JCEM", "2006-12-27",
      "In children with severe IGF-I deficiency due to growth hormone insensitivity, mean height velocity rose from 2.8 cm per year at baseline to 8.0 cm per year during the first year of recombinant human IGF-I exposure.",
      "This predominantly open-label study compared growth with baseline. It did not evaluate Long R3 IGF-I or other IGF-I variants.", "2026-12-16"),
    tesamorelinPooled,
    cjcHormones,
    acromegalyTrial,
  ],
  follistatin: [
    checkedStudy(39895162, "Ayaz et al., J Cachexia Sarcopenia Muscle", "2025-02",
      "After 12 weeks, older adults in the exercise group had higher circulating follistatin than controls. Of 66 randomized participants, 31 in each group completed the study.",
      "The study tracked a naturally occurring protein after exercise. It cannot show whether giving follistatin increases muscle mass.", "2026-12-16"),
    checkedStudy(26652766, "Hansen et al., JCEM", "2015-12-10",
      "In human participants, investigators identified the liver as a source of circulating follistatin at rest and during exercise.",
      "This study measured endogenous secretion. It cannot establish the effect of administering follistatin on muscle growth.", "2026-12-16"),
  ],
  egf: [
    paper("clinical", 29902542, "Park et al., Diabetes Research and Clinical Practice", "2018-06-11",
      "In a trial of chronic diabetic foot ulcers, 73.2% of participants in the topical recombinant human EGF group achieved complete healing compared with 50.6% in the placebo group.",
      "The outcome applies to the formulation and wounds studied. The trial did not compare EGF with becaplermin."),
  ],
  becaplermin: [
    paper("clinical", 9589248, "Wieman et al., Diabetes Care", "1998-05",
      "In a phase 3 trial of chronic diabetic neuropathic lower-extremity ulcers, complete closure occurred in 50% of participants in one becaplermin gel arm and 35% in the placebo gel arm.",
      "The comparison concerns one trial arm alongside wound care. The percentages cannot rank different growth factors across trials."),
  ],
  palifermin: [
    paper("clinical", 15602019, "Spielberger et al., NEJM", "2004-12",
      "In a trial involving intensive therapy for hematologic cancers, WHO grade 3 or 4 oral mucositis occurred in 63% of the palifermin group and 98% of the placebo group.",
      "The study measured severe oral mucositis in a specific cancer treatment setting. It cannot establish an effect on skin ulcer closure."),
  ],
  "interferon-alfa": [
    checkedStudy(8558223, "Kirkwood et al., Journal of Clinical Oncology, ECOG E1684", "1996-01",
      "In ECOG E1684, participants with resected high-risk melanoma assigned to interferon alfa-2b had longer relapse-free survival than those assigned to observation.",
      "This historical trial evaluated alfa-2b after surgery. It cannot establish an effect for all IFNA2 preparations or compare current therapies.", "2026-12-16"),
  ],
  "interferon-beta": [
    paper("clinical", 9820297, "PRISMS Study Group, The Lancet", "1998-11",
      "In relapsing-remitting multiple sclerosis, PRISMS reported mean two-year relapse counts of 1.82 and 1.73 in the two interferon beta-1a arms and 2.56 with placebo.",
      "These results apply to beta-1a in the population studied. They do not compare beta-1a with beta-1b."),
  ],
  oxytocin: [
    paper("clinical", 29949473, "Widmer et al., NEJM, CHAMPION", "2018-06-27",
      "After vaginal birth, blood loss of at least 500 mL or use of additional uterotonic agents occurred in 14.4% of the oxytocin group and 14.5% of the heat-stable carbetocin group.",
      "Carbetocin met the noninferiority criterion for this composite outcome. The trial did not establish noninferiority for blood loss of at least 1,000 mL alone."),
  ],
  "insulin-degludec": [devote, surpass3, beginAddOn],

  "mots-c": [
    paper("preclinical", 25738459, "Lee et al., Cell Metabolism", "2015-03",
      "In mice fed a high-fat diet, Lee and colleagues reported that MOTS-c prevented the development of insulin resistance."),
    checkedStudy(33473109, "Reynolds et al., Nature Communications", "2021-01-20",
      "In the human exercise study, levels of naturally produced MOTS-c rose in skeletal muscle and circulation after exercise.",
      "The human study measured a response to exercise. It cannot establish what administering MOTS-c would do to exercise performance or lifespan.", "2026-12-16"),
  ],
  "thymosin-alpha-1": [
    structure("thymosin-alpha-1-sequence", 16130571,
      "Ac-Ser-Asp-Ala-Ala-Val-Asp-Thr-Ser-Ser-Glu-Ile-Thr-Thr-Lys-Asp-Leu-Lys-Glu-Lys-Lys-Glu-Val-Val-Glu-Glu-Ala-Glu-Asn-OH",
      "The 28-residue thymosin alpha-1 chain has an acetyl group on its N-terminal serine."),
    paper("preclinical", 38149577, "Espinar-Buitrago et al., International Immunopharmacology", "2023-10-31",
      "In a dendritic cell experiment, thymosin alpha-1 reduced expression of the immune checkpoint protein PD-L1, particularly in plasmacytoid dendritic cells."),
    checkedStudy(39814420, "Wu et al., BMJ, TESTS", "2025-01-15",
      "In the TESTS phase 3 sepsis trial, 28-day mortality was 23.4% with thymosin alpha-1 and 24.1% with placebo among 1,089 adults in the analysis.",
      "The trial did not detect a survival benefit. Changes in immune markers in isolated cells cannot predict survival in sepsis.", "2026-12-15"),
    paper("clinical", 23327199, "Wu et al., Critical Care, ETASS", "2013-01-17",
      "In the earlier ETASS sepsis trial, 28-day mortality was 26.0% with thymosin alpha-1 and 35.0% in the control group (relative risk 0.74, 95% CI 0.54–1.02).",
      "The confidence interval for the relative risk includes 1. The numerical difference alone cannot establish a survival benefit."),
  ],
  "ll-37": [
    paper("preclinical", 12603850, "Heilborn et al., Journal of Investigative Dermatology", "2003-03",
      "Antibodies against LL-37 inhibited the formation of new surface epithelium in a human skin culture model."),
    checkedStudy(34687253, "Mahlapuu et al., Wound Repair and Regeneration", "2021-10-23",
      "In the full analysis set of 144 participants, investigators found no statistically significant difference in confirmed venous leg ulcer closure between either LL-37 group and placebo.",
      "A subgroup finding in larger ulcers requires confirmation in a trial designed to test that question.", "2026-12-16"),
  ],
  selank: [
    checkedStudy(26356395, "Medvedev et al., Zhurnal Nevrologii i Psikhiatrii imeni S.S. Korsakova", "2015",
      "At day 14, 40% of participants receiving Selank plus phenazepam and 23% receiving phenazepam alone met the study’s response criterion. The difference was not statistically significant (P = 0.14).",
      "This open study tested Selank as an addition to phenazepam. It cannot establish the effect of Selank alone.", "2026-12-16"),
    paper("preclinical", 26924987, "Volkova et al., Frontiers in Pharmacology", "2016-02-18",
      "In rat frontal cortex, changes in gene expression one hour after Selank exposure correlated with those after GABA exposure."),
    checkedStudy(18454096, "Zozulia et al., Zhurnal Nevrologii i Psikhiatrii imeni S.S. Korsakova", "2008",
      "A study of 62 patients with generalized anxiety disorder or neurasthenia reported similar changes in anxiety symptoms with Selank (30 patients) and medazepam (32 patients).",
      "The abstract describes an active comparator. Similar reported changes establish neither equivalence nor the size of any effect relative to placebo.", "2026-12-16"),
    connectivityStudy,
  ],
  semax: [
    checkedStudy(12459874, "Ivanikov et al., Bull Exp Biol Med", "2002-07",
      "A 2002 report on refractory peptic ulcers described healing at day 14 in 89.5% of patients receiving Semax with other treatments and 30.8% of controls.",
      "The report cannot isolate the contribution of Semax. The abstract omits group sizes and provides no information about cognitive outcomes.", "2026-12-16"),
    paper("preclinical", 16996037, "Dolotov et al., Brain Research", "2006-09-22",
      "In rat hippocampus, investigators measured an increase in brain-derived neurotrophic factor (BDNF) protein after Semax exposure."),
    { ...connectivityStudy,
      limitation: "The scans measured short-term changes in brain activity. They cannot establish an improvement in memory or everyday function." },
  ],
  epitalon: [
    checkedStudy(33280326, "Ivko et al., Advances in Gerontology", "2020",
      "Researchers reported that urinary excretion of a melatonin metabolite rose to 1.7 times baseline after AEDG (Epitalon) in a study of night workers.",
      "This is a within-group biomarker measurement. The study did not measure sleep outcomes or vision.", "2026-12-16"),
    paper("preclinical", 12937682, "Khavinson et al., Bulletin of Experimental Biology and Medicine", "2003-06",
      "The researchers observed telomere elongation in cultured human fetal fibroblasts exposed to Epithalon."),
    paper("preclinical", 11087911, "Khavinson et al., Mechanisms of Ageing and Development", "2000-12",
      "In a fruit fly experiment, the researchers reported an 11–16% increase in adult lifespan with Epitalon."),
    checkedStudy(12195242, "Khavinson et al., Neuro Endocrinology Letters", "2002-08",
      "A report on the tetrapeptide Ala–Glu–Asp–Gly described clinical improvement in patients with degenerative retinal lesions.",
      "The abstract gives no patient count, comparator or definition of improvement. The human report did not measure lifespan. The telomere finding comes from cell culture.", "2026-12-16"),
  ],
  "kisspeptin-10": [
    checkedStudy(22956346, "George et al., Human Reproduction", "2012-09-05",
      "The investigators observed an acute increase in luteinizing hormone secretion after kisspeptin-10 in women studied during the follicular phase and in postmenopausal women.",
      "Responses varied across hormonal contexts. The short observation period cannot establish effects on ovulation or pregnancy.", "2026-12-16"),
    structure("kisspeptin-10-sequence", 25240297, "H-Tyr-Asn-Trp-Asn-Ser-Phe-Gly-Leu-Arg-Phe-NH2",
      "The ten-residue sequence in PubChem ends in phenylalaninamide."),
    paper("preclinical", 42159865, "Radwańska et al., Pharmacological Reports", "2026-05-20",
      "Kisspeptin-10 increased secretion of decorin in cultured human cardiac fibroblasts."),
    checkedStudy(21632807, "George et al., JCEM", "2011-06-01",
      "In men, investigators observed a rapid rise in serum luteinizing hormone after exposure to kisspeptin-10.",
      "A short-term hormone measurement cannot establish a change in fertility or pregnancy outcomes.", "2026-12-16"),
  ],
  hexarelin: [
    checkedStudy(9156035, "Loche et al., Clinical Endocrinology", "1997-03",
      "In eight men, mean peak growth hormone concentrations after hexarelin did not differ significantly between morning testing and testing during sleep.",
      "This two-hour test measured hormone release. It cannot show whether sleep quality changed.", "2026-12-16"),
    paper("preclinical", 15361691, "Bresciani et al., Neuroendocrinology", "2004-09-10",
      "In the rat study, hexarelin increased pituitary GHS-R1a messenger RNA in normal infant rats. The investigators saw no increase in normal young adult rats."),
    checkedStudy(15177700, "Frieboes et al., Psychoneuroendocrinology", "2004-08",
      "In a placebo comparison involving seven healthy young volunteers, growth hormone concentrations rose overnight after hexarelin exposure.",
      "The study measured overnight hormone secretion. It cannot establish long-term changes in body composition.", "2026-12-16"),
  ],
  "bpc-157": [
    paper("preclinical", 21030672, "Chang et al., Journal of Applied Physiology", "2010-10-28",
      "BPC-157 increased migration of cultured fibroblasts from rat Achilles tendon."),
    checkedStudy(34324435, "Lee and Padgett, Alternative Therapies in Health and Medicine", "2021-07",
      "In a retrospective telephone follow-up, 11 of 12 people who received BPC-157 alone reported improvement in knee pain.",
      "The survey lacked a placebo group. Self-reported pain changes cannot establish tendon repair or a causal effect.", "2026-12-16"),
  ],
  "tb-500": [
    paper("preclinical", 22962027, "Esposito et al., Drug Testing and Analysis", "2012-09-07",
      "Mass spectrometry identified Ac-LKKTETQ, the N-acetylated fragment corresponding to residues 17–23 of human thymosin β4, in the tested TB-500 formulation.",
      "Identifying the fragment in a tested formulation records no human healing outcome."),
    paper("preclinical", 38382158, "Rahaman et al., Journal of Chromatography B", "2024-02-07",
      "In a fibroblast wound assay, only the metabolite Ac-LKKTE showed significant activity relative to the control.",
      "The result concerns a metabolite in cell culture. It gives no human healing outcome for the intact seven-residue fragment."),
  ],
  "cjc-1295": [
    structure("cjc-1295-sequence", 91971820,
      "Tyr-D-Ala-Asp-Ala-Ile-Phe-Thr-Gln-Ser-Tyr-Arg-Lys-Val-Leu-Ala-Gln-Leu-Ser-Ala-Arg-Lys-Leu-Leu-Gln-Asp-Ile-Leu-Ser-Arg-Lys-NH2",
      "The CJC-1295 registry structure carries a maleimidopropionyl group on the side chain of the added C-terminal Lys30."),
    paper("preclinical", 15817669, "Jetté et al., Endocrinology", "2005-04-07",
      "In rats, the two-hour area under the growth hormone curve was four times as large with CJC-1295 as with human GRF(1–29)."),
    cjcHormones,
    {
      id: "cjc-study-one-events", tier: "clinical", date: "2005-12-13",
      source: "Teichman et al., JCEM. PMID 16352683. Counts from the FDA briefing document, December 2024, p. 36.",
      url: "https://pubmed.ncbi.nlm.nih.gov/16352683/",
      locator: { label: "FDA review · Study 1 adverse events, p. 36", url: "https://www.fda.gov/media/183819/download#page=40" },
      checkedOn: "2026-12-16", scope: "Study 1 safety population, FDA briefing pp. 33 and 36–37",
      text: "The FDA review of the first CJC-1295 trial reports adverse events in 33 of 35 participants receiving CJC-1295 and two of seven receiving placebo.",
      limitation: "The study combined several exposure levels and had a small placebo group. An event during follow-up does not establish that the study drug caused it.",
    },
  ],
  ipamorelin: [
    paper("preclinical", 9849822, "Raun et al., European Journal of Endocrinology", "1998-11",
      "Ipamorelin stimulated growth hormone release from primary rat pituitary cells."),
    paper("clinical", 25331030, "Beck et al., International Journal of Colorectal Disease", "2014-10-21",
      "After bowel resection, the randomized phase 2 trial found no statistically significant difference in time to the first tolerated solid meal between ipamorelin and placebo (P = 0.15).",
      "The trial assessed postoperative recovery. A nonsignificant difference does not establish equivalence."),
  ],
  "ghrp-2": [
    ghrpStudy("GHRP-2"),
    checkedStudy(15699539, "Laferrère et al., JCEM", "2005-02",
      "Seven healthy men consumed an average of 35.9% more at a test meal during GHRP-2 exposure than during saline exposure.",
      "One test meal in seven participants cannot establish long-term effects on appetite or body weight.", "2026-12-16"),
  ],
  "ghrp-6": [
    {
      id: "ghrp-6-sequence", tier: "reference", date: "2026-08-11", checkedOn: catalogReview,
      source: "NCATS GSRS, hexapeptide-2, UNII 4H7N4I6X6A. Record last edited.",
      url: "https://gsrs.ncats.nih.gov/api/v1/substances/c8515c21-f339-4a98-a4ea-0d58b4473eba?view=full",
      sequence: "H-His-D-Trp-Ala-Trp-D-Phe-Lys-NH2",
      text: "The GSRS name for GHRP-6 specifies D-tryptophan at position 2 and D-phenylalanine at position 5.",
    },
    ghrpStudy("GHRP-6"),
    checkedStudy(9509075, "Popovic et al., Clinical Endocrinology", "1998-01",
      "In participants with macroprolactinomas before treatment, the reported mean peak growth hormone response to GHRP-6 was 8 mU/L.",
      "The investigators measured a short-term hormonal response in a specific pituitary disorder. This result gives no clinical outcome for healthy adults.", "2026-12-16"),
  ],
  "melanotan-ii": [
    checkedStudy(9679884, "Wessells et al., Journal of Urology", "1998-08",
      "In a crossover study of ten men, penile tip rigidity exceeded 80% for an average of 38 minutes with melanotan II and three minutes with placebo.",
      "Monitoring lasted six hours. The study cannot establish lasting benefit or effects on skin pigmentation. Participants reported nausea more often with melanotan II.", "2026-12-16"),
    paper("preclinical", 29812984, "Jain et al., American Journal of Physiology – Endocrinology and Metabolism", "2018-05-29",
      "The transient fall in body temperature seen with Melanotan II in mice was absent in the mast-cell-deficient mice studied."),
    checkedStudy(8637402, "Dorr et al., Life Sciences", "1996",
      "In a phase 1 pilot, two of three volunteers showed increased pigmentation by reflectance measurements one week after the study exposures ended.",
      "Three volunteers and short follow-up cannot establish long-term safety or the frequency of adverse events.", "2026-12-16"),
  ],
  "aod-9604": [
    structure("aod-9604-sequence", 71300630,
      "H-Tyr-Leu-Arg-Ile-Val-Gln-Cys-Arg-Ser-Val-Glu-Gly-Ser-Cys-Gly-Phe-OH",
      "The AOD-9604 structure contains an intrachain disulfide bridge between Cys7 and Cys14."),
    paper("preclinical", 11713213, "Heffernan et al., Endocrinology", "2001-12",
      "Heffernan and colleagues reported reduced body fat in obese mice exposed to AOD-9604."),
    {
      id: "aod-9604-events", tier: "clinical", date: "2013-04-24",
      source: "Stier et al., Journal of Endocrinology and Metabolism. METAOD006, Table 2.",
      url: "https://jofem.org/index.php/jofem/article/view/157/194",
      locator: { label: "Table 2 · Serious adverse events", url: "https://www.jofem.org/tables/jem157wt.htm#outT2" },
      scope: "METAOD006, 24-week study, results and Table 2", checkedOn: "2026-12-16",
      text: "In METAOD006, 18 of 502 participants reported at least one serious adverse event. Table 2 lists 8 of 125 in the placebo group and 3 of 127, 1 of 125 and 6 of 125 in the three AOD-9604 groups in table order.",
      limitation: "These counts describe participants who reported events. They cannot establish causation or a difference in safety between groups.",
    },
    {
      id: "aod-9604-igf", tier: "clinical", source: "Stier et al., Journal of Endocrinology and Metabolism, 3(1–2), 7–15. Issue date.",
      url: "https://jofem.org/index.php/jofem/article/view/157/194", date: "2013-04-24",
      checkedOn: "2026-12-16", scope: "METAOD005 results, Table 1",
      locator: { label: "IGF-1 changes at 12 weeks", url: "https://www.jofem.org/tables/jem157wt.htm#outT1" },
      text: "In the 12-week METAOD005 trial, researchers found no statistically significant difference in serum IGF-1 changes between AOD-9604 groups and placebo.",
      limitation: "The IGF-1 observation cannot establish weight-loss efficacy or rule out other adverse effects.",
    },
  ],
  "igf-1-des": [
    {
      id: "igf-1-des-sequence", tier: "reference", date: "2026-08-11", checkedOn: "2026-12-25",
      source: "NCATS GSRS, des(1-3) human insulin-like growth factor I, UNII AG0WVP88OA. Record last edited.",
      url: "https://gsrs.ncats.nih.gov/api/v1/substances/d94210ec-820f-4b69-9146-cac8b8054256?view=full",
      scope: "Protein subunit 1 and disulfide links",
      sequence: "Thr-Leu-Cys-Gly-Ala-Glu-Leu-Val-Asp-Ala-Leu-Gln-Phe-Val-Cys-Gly-Asp-Arg-Gly-Phe-Tyr-Phe-Asn-Lys-Pro-Thr-Gly-Tyr-Gly-Ser-Ser-Ser-Arg-Arg-Ala-Pro-Gln-Thr-Gly-Ile-Val-Asp-Glu-Cys-Cys-Phe-Arg-Ser-Cys-Asp-Leu-Arg-Arg-Leu-Glu-Met-Tyr-Cys-Ala-Pro-Leu-Lys-Pro-Ala-Lys-Ser-Ala",
      text: "GSRS lists a 67-residue human chain beginning Thr-Leu-Cys, with disulfide bridges linking cysteines 3–45, 15–58 and 44–49.",
    },
    paper("preclinical", 2005410, "Ballard et al., Journal of Endocrinology", "1991-02",
      "In rats, labeled des(1–3)IGF-I cleared from plasma more rapidly than labeled IGF-I or IGF-II.",
      "Tracer clearance in rats cannot establish human growth effects or a comparison with Long R3 IGF-I."),
  ],
  "igf-1-lr3": [
    {
      id: "lr3-chain-a", tier: "reference", date: "2000-05-23", checkedOn: catalogReview,
      source: "RCSB PDB 3LRI, chain A. Initial release.", url: "https://files.rcsb.org/download/3LRI.pdb",
      scope: "SEQRES and SSBOND records, deposited chain numbering",
      sequence: "Met-Phe-Pro-Ala-Met-Pro-Leu-Ser-Ser-Leu-Phe-Val-Asn-Gly-Pro-Arg-Thr-Leu-Cys-Gly-Ala-Glu-Leu-Val-Asp-Ala-Leu-Gln-Phe-Val-Cys-Gly-Asp-Arg-Gly-Phe-Tyr-Phe-Asn-Lys-Pro-Thr-Gly-Tyr-Gly-Ser-Ser-Ser-Arg-Arg-Ala-Cys-Gln-Thr-Gly-Ile-Val-Asp-Glu-Cys-Cys-Phe-Arg-Ser-Cys-Asp-Leu-Arg-Arg-Leu-Glu-Met-Tyr-Cys-Ala-Pro-Leu-Lys-Pro-Ala-Lys-Ser-Ala",
      text: "PDB 3LRI records three disulfides in chain A, linking cysteines 19–61, 31–74 and 60–65.",
    },
    {
      id: "lr3-variant", tier: "reference", date: "2000-05-23", checkedOn: catalogReview,
      source: "RCSB PDB 3LRI, chain A. Initial release.", url: "https://files.rcsb.org/download/3LRI.pdb",
      scope: "DBREF and SEQADV records. The sequence displayed here is specific to this deposition.",
      text: "After a 13-residue N-terminal extension, the deposit flags two differences from the aligned human IGF-I domain. Arg16 replaces Glu at domain position 3, and Cys52 replaces Pro at domain position 39.",
    },
    paper("preclinical", 7561636, "Conlon et al., Journal of Endocrinology", "1995-08",
      "In guinea pigs, Long R3 IGF-I increased kidney weight relative to body weight without a significant increase in overall weight gain.",
      "The study describes an animal model. Clinical evidence for other IGF-I molecules cannot establish an effect of this analog in humans."),
  ],
  sermorelin: [
    structure("sermorelin-sequence", 16132413,
      "Tyr-Ala-Asp-Ala-Ile-Phe-Thr-Asn-Ser-Tyr-Arg-Lys-Val-Leu-Gly-Gln-Leu-Ser-Ala-Arg-Lys-Leu-Leu-Gln-Asp-Ile-Met-Ser-Arg-NH2",
      "Sermorelin corresponds to the amidated 1–29 fragment of human growth hormone-releasing factor."),
    paper("preclinical", 8985668, "Soliman et al., Domestic Animal Endocrinology", "1997-01",
      "Human GRF(1–29)-NH₂ stimulated growth hormone release from cultured bovine anterior pituitary cells."),
    checkedStudy(8772599, "Thorner et al., Geref International Study Group, JCEM", "1996-03",
      "An open-label study treated 110 prepubertal children with growth hormone deficiency. Of these, 86 qualified for the efficacy analysis. Mean height velocity rose from 4.1 cm/year at baseline to 8.0 at six months and 7.2 at 12 months with GHRH(1–29).",
      "The study lacked a parallel control arm. It provides no adult outcome or evidence of current product availability.", "2026-12-16"),
  ],
  tesamorelin: [
    structure("tesamorelin-sequence", 16137828,
      "Tyr-Ala-Asp-Ala-Ile-Phe-Thr-Asn-Ser-Tyr-Arg-Lys-Val-Leu-Gly-Gln-Leu-Ser-Ala-Arg-Lys-Leu-Leu-Gln-Asp-Ile-Met-Ser-Arg-Gln-Gln-Gly-Glu-Ser-Asn-Gln-Glu-Arg-Gly-Ala-Arg-Ala-Arg-Leu-NH2",
      "Tesamorelin carries an N-terminal (3E)-hexenoyl group and ends in leucinamide."),
    paper("preclinical", 38416754, "Chege et al., PLOS ONE", "2024-02-28",
      "A rat study compared antiretroviral therapy with and without tesamorelin across three diets and assessed adiposity at week 24."),
    tesamorelinPooled,
  ],
  semaglutide: [
    structure("semaglutide-identity", 56843331,
      "His-Aib-Glu-Gly-Thr-Phe-Thr-Ser-Asp-Val-Ser-Ser-Tyr-Leu-Glu-Gly-Gln-Ala-Ala-Lys-Glu-Phe-Ile-Ala-Trp-Leu-Val-Arg-Gly-Arg-Gly-OH",
      "Semaglutide carries a C18 diacid through a linker on Lys20 of the 31-residue chain (Lys26 in GLP-1 numbering)."),
    paper("preclinical", 26308095, "Lau et al., Journal of Medicinal Chemistry", "2015-09-11",
      "In the binding experiments, semaglutide had higher albumin affinity than liraglutide."),
    surpass,
    surmount5,
    sustain11,
    survodutideDiabetesTrial,
  ],
  tirzepatide: [
    structure("tirzepatide-identity", 156588324,
      "Tyr-Aib-Glu-Gly-Thr-Phe-Thr-Ser-Asp-Tyr-Ser-Ile-Aib-Leu-Asp-Lys-Ile-Ala-Gln-Lys-Ala-Phe-Val-Gln-Trp-Leu-Ile-Ala-Gly-Gly-Pro-Ser-Ser-Gly-Ala-Pro-Pro-Pro-Ser-NH2",
      "Tirzepatide carries a C20 fatty diacid through a linker on Lys20 of its amidated chain."),
    paper("preclinical", 30473097, "Coskun et al., Molecular Metabolism", "2018-10-03",
      "LY3298176 (tirzepatide) activated both GIP and GLP-1 receptor signaling in cell assays."),
    surpass,
    surmount5,
    surpass3,
    surpass6,
  ],
  "insulin-lispro": [lisproCrossover, surpass6, award4, exenatideLispro],
  "insulin-aspart": [
    pumpTrial,
    sustain11,
    beginAddOn,
    aspartAdiponectin, detemirMarkers,
    {
      id: "aspart-b28", tier: "reference", date: catalogReview, checkedOn: catalogReview,
      source: "PubChem CID 16132418. Registry lookup.", url: "https://pubchem.ncbi.nlm.nih.gov/compound/16132418",
      text: "PubChem identifies insulin aspart as the B28-Asp analog of insulin.",
    },
    {
      id: "insulin-aspart-pubchem", tier: "reference", date: "2026-12-25", checkedOn: "2026-12-25",
      source: "PubChem CID 16132418. Registry lookup.", url: "https://pubchem.ncbi.nlm.nih.gov/compound/16132418",
      scope: "PubChem CID, molecular formula and molecular weight",
      text: "Recorded in PubChem as CID 16132418, molecular formula C256H387N65O79S6, molecular weight 5832 g/mol.",
      summary: "PubChem CID 16132418 lists C256H387N65O79S6 and 5832 g/mol. That is six hydrogens more than the NovoLog label gives, the number lost when three disulfide bonds form. This record takes its mass from the label.",
      limitation: "This formula has six more hydrogens than the one on the NovoLog label. The gap equals the hydrogens lost when three disulfide bonds form, so this record takes its mass from the label.",
    },
  ],
  "insulin-glargine": [
    devote,
    detemirTrial,
    award4,
    lead5,
    exenatideGlargine,
    getGoalDuo2,
    exenatideLispro,
    basalInsulinRatio,
    fgf21GlargineCase,
    {
      id: "glargine-chain", tier: "reference", date: "2023-07-22", checkedOn: catalogReview,
      source: "DailyMed, Lantus SoloStar, description. SPL version 6.",
      url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=3a97c40f-0c83-42d7-a8ee-484b208db4e3&version=6",
      text: "Relative to human insulin, insulin glargine has glycine in place of asparagine at A21 and two additional arginines at the B-chain C-terminus.",
    },
  ],
  bremelanotide: [
    paper("clinical", 31599840, "Kingsberg et al., Obstetrics & Gynecology", "2019-11",
      "In two randomized phase 3 trials in premenopausal women with hypoactive sexual desire disorder, bremelanotide improved sexual desire scores compared with placebo.",
      "These results concern a defined population and patient-reported outcome. They cannot be transferred to Melanotan II."),
    structure("bremelanotide-sequence", 9941379, "Ac-Nle-Cyclo[Asp-His-D-Phe-Arg-Trp-Lys]-OH",
      "Bremelanotide contains an Asp2–Lys7 lactam ring and ends in a free carboxyl group."),
  ],
  setmelanotide: [
    checkedStudy(33137293, "Clément et al., The Lancet Diabetes & Endocrinology", "2020-10-30",
      "At about one year, 8 of 10 participants in the POMC trial and 5 of 11 in the LEPR trial reached the prespecified threshold of at least 10% weight loss from baseline.",
      "The primary analysis in these small, single-arm trials concerned specific genetic forms of severe obesity. It cannot estimate an effect in the general population.", "2026-12-16"),
    structure("setmelanotide-sequence", 11993702, "Ac-Arg-Cys-D-Ala-His-D-Phe-Arg-Trp-Cys-NH2",
      "A disulfide bridge links Cys2 and Cys8 in setmelanotide."),
  ],
  afamelanotide: [
    paper("clinical", 26132941, "Langendonk et al., NEJM", "2015-07",
      "Participants with erythropoietic protoporphyria assigned to afamelanotide spent more time in sunlight without pain than those assigned to placebo.",
      "The outcome concerns light tolerance in erythropoietic protoporphyria. It cannot establish protection against ultraviolet damage."),
    structure("afamelanotide-sequence", 16197727, "Ac-Ser-Tyr-Ser-Nle-Glu-His-D-Phe-Arg-Trp-Gly-Lys-Pro-Val-NH2",
      "The afamelanotide chain contains norleucine at position 4 and D-phenylalanine at position 7."),
  ],
};

export const additions: CatalogEntry[] = [
  {
    lastReviewed: "2026-12-16",
    slug: "humanin", name: "Humanin", aliases: ["HN"],
    kind: "peptide", molecularClass: "named", part: "research_peptides", market: "research_use_only",
    overview: "Humanin · The 24-residue sequence, neuronal cell models and endogenous levels after exercise.",
    claims: [
      {
        id: "humanin-sequence", tier: "reference", date: "2001-05-22", checkedOn: "2026-12-15",
        locator: { label: "Screening of Antagonistic Genes", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC33469/#sec6" },
        source: "Hashimoto et al., PNAS, PMID 11371646. Results.",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC33469/",
        sequence: "Met-Ala-Pro-Arg-Gly-Phe-Ser-Cys-Leu-Leu-Leu-Leu-Thr-Ser-Glu-Ile-Asp-Leu-Pro-Val-Lys-Arg-Arg-Ala",
        text: "Hashimoto and colleagues found a short reading frame that predicts a 24-residue peptide beginning Met–Ala–Pro–Arg. They named the peptide Humanin.",
        limitation: "The authors later clarified that this experiment could not establish whether the body produces the predicted peptide.",
      },
      {
        id: "humanin-correction", tier: "reference", date: "2001-10-16", checkedOn: "2026-12-15",
        source: "PNAS correction, 98(22), page 12854. Medical Sciences.",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC60143/",
        text: "The authors reported that the long Humanin cDNA sequence was nearly identical to mitochondrial 16S ribosomal RNA. They also corrected the GenBank accession to AY029066.",
      },
      { ...paper("preclinical", 11371646, "Hashimoto et al., PNAS", "2001-05-22",
        "In cultured neuronal cells, expression of Humanin protected against cell death induced by amyloid beta."), checkedOn: "2026-12-15" },
      checkedStudy(34525397, "Cai et al., Biochim Biophys Acta Gen Subj", "2021-09-12",
        "Among 327 hospital patients, circulating Humanin at admission was lower in patients with angina or myocardial infarction than in controls.",
        "These groups differed in clinical status. The findings cannot establish whether Humanin protects against heart disease.", "2026-12-16"),
      checkedStudy(32271093, "Woodhead et al., Journal of Applied Physiology", "2020-04-09",
        "In ten healthy young men, muscle and plasma Humanin increased after an acute bout of high-intensity interval exercise.",
        "The investigators measured endogenous Humanin. This study cannot establish whether administering Humanin affects cognition or exercise performance.", "2026-12-16"),
    ],
  },
  {
    lastReviewed: "2026-12-16",
    slug: "shlp2", name: "SHLP2", aliases: ["Small humanin-like peptide 2", "SHLP-2"],
    kind: "peptide", molecularClass: "named", part: "research_peptides", market: "research_use_only",
    overview: "SHLP2 · Predicted sequence, cell differentiation and plasma measurements after exercise.",
    claims: [
      {
        id: "shlp2-sequence", tier: "reference", date: "2016-04-10", checkedOn: catalogReview,
        source: "Cobb et al., Aging, PMID 27070352. Figure 1A–B.",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4925829/",
        sequence: "Met-Gly-Val-Lys-Phe-Phe-Thr-Leu-Ser-Thr-Arg-Phe-Phe-Pro-Ser-Val-Gln-Arg-Ala-Val-Pro-Leu-Trp-Thr-Asn-Ser",
        text: "Cobb and colleagues mapped the predicted 26-residue sequence of small humanin-like peptide 2 to the mitochondrial 16S ribosomal RNA region.",
      },
      paper("preclinical", 27070352, "Cobb et al., Aging", "2016-04-10",
        "SHLP2 enhanced differentiation of 3T3-L1 preadipocytes in cell culture."),
      { ...checkedStudy(29212276, "Xiao et al., Oncotarget", "2017-08-10",
        "Among men selected by prostate biopsy results, median pre-biopsy serum SHLP2 was lower in 100 cancer cases than in 100 controls.",
        "This selected sample cannot establish screening accuracy in the general population or a protective effect of SHLP2.", "2026-12-16"),
        locator: { label: "Table 1", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5706922/#T1" }, scope: "Table 1, median serum SHLP2" },
      checkedStudy(32271093, "Woodhead et al., Journal of Applied Physiology", "2020-04-09",
        "Plasma SHLP2 did not show the acute post-exercise increase reported for Humanin in the same study of ten men.",
        "This small exercise study measured circulating peptide levels. It cannot rule out responses in other tissues or after different exercise protocols.", "2026-12-16"),
    ],
  },
  {
    lastReviewed: "2026-12-14",
    slug: "cagrilintide", name: "Cagrilintide", aliases: [],
    kind: "peptide", molecularClass: "metabolic", part: "research_peptides", market: "research_use_only",
    overview: "Cagrilintide · Amylin receptor experiments and a single-agent phase 2 trial.",
    claims: [
      {
        id: "cagrilintide-identity", tier: "reference", date: "2026-08-10", checkedOn: catalogReview,
        source: "NCATS GSRS, cagrilintide, UNII AO43BIF1U8. Record last edited.",
        url: "https://gsrs.ncats.nih.gov/api/v1/substances/524748b5-2a42-4b81-822e-35062e471925?view=full",
        scope: "Protein subunit 1 numbering excludes the N-terminal lipid and glutamyl linker.",
        sequence: "Lys-Cys-Asn-Thr-Ala-Thr-Cys-Ala-Thr-Gln-Arg-Leu-Ala-Glu-Phe-Leu-Arg-His-Ser-Ser-Asn-Asn-Phe-Gly-Pro-Ile-Leu-Pro-Pro-Thr-Asn-Val-Gly-Ser-Asn-Thr-Pro-NH2",
        text: "GSRS records a disulfide bridge between Cys2 and Cys7 of the 37-residue peptide chain.",
      },
      paper("preclinical", 40609154, "Carvas et al., EBioMedicine", "2025-07-03",
        "In mice, the researchers linked cagrilintide-associated weight changes to amylin receptors 1 and 3."),
      cagrilintideTrial,
    ],
  },
  {
    lastReviewed: "2026-12-15",
    slug: "survodutide", name: "Survodutide", aliases: ["BI 456906", "BI456906"],
    kind: "peptide", molecularClass: "metabolic", part: "research_peptides", market: "research_use_only",
    overview: "Survodutide · Modified peptide structure, mouse studies and phase 2 trials of weight and glucose control.",
    claims: [
      {
        id: "survodutide-identity", tier: "reference", date: "2026-08-11", checkedOn: catalogReview,
        source: "NCATS GSRS, survodutide, UNII 2ALA66NS64. Record last edited.",
        url: "https://gsrs.ncats.nih.gov/api/v1/substances/16a3738b-e63b-ea92-8d33-77fab5605eda?view=full",
        scope: "Ac4c denotes 1-aminocyclobutane-1-carboxylic acid. The backbone count excludes the linker.",
        sequence: "His-Ac4c-Gln-Gly-Thr-Phe-Thr-Ser-Asp-Tyr-Ser-Lys-Tyr-Leu-Asp-Glu-Arg-Ala-Ala-Lys-Asp-Phe-Ile-Lys-Trp-Leu-Glu-Ser-Ala-NH2",
        text: "The systematic name places the lipid linker on Lys24 of the amidated 29-residue chain.",
      },
      paper("preclinical", 38560764, "Thomas et al., Diabetes, Obesity and Metabolism", "2024-04-01",
        "Survodutide lowered glycated hemoglobin in the diabetic mouse model studied."),
      paper("clinical", 38330987, "Le Roux et al., The Lancet Diabetes & Endocrinology", "2024-02-05",
        "In the phase 2 analysis by planned treatment, mean weight changes at 46 weeks ranged from −6.2% to −14.9% across survodutide groups and were −2.8% with placebo.",
        "Only 233 of 386 treated participants completed the treatment period. The planned-treatment estimates differ in scope from a summary of completers alone."),
      survodutideDiabetesTrial,
    ],
  },
  {
    lastReviewed: "2026-12-14",
    slug: "mazdutide", name: "Mazdutide", aliases: ["IBI362", "LY3305677"],
    kind: "peptide", molecularClass: "metabolic", part: "research_peptides", market: "research_use_only",
    overview: "Mazdutide · Modified peptide structure, mouse data and phase 2 studies of weight and glucose control.",
    claims: [
      {
        id: "mazdutide-identity", tier: "reference", date: "2026-08-11", checkedOn: catalogReview,
        source: "NCATS GSRS, mazdutide, UNII MB76Z4IBZ5. Record last edited.",
        url: "https://gsrs.ncats.nih.gov/api/v1/substances/f7c54d54-5dd2-4052-90a6-61e7c9842bab?view=full",
        scope: "The systematic name specifies 2-methylalanine (Aib) at position 2.",
        sequence: "His-Aib-Gln-Gly-Thr-Phe-Thr-Ser-Asp-Tyr-Ser-Lys-Tyr-Leu-Asp-Glu-Lys-Lys-Ala-Lys-Glu-Phe-Val-Glu-Trp-Leu-Leu-Glu-Gly-Gly-Pro-Ser-Ser-Gly-NH2",
        text: "The systematic name places the lipid linker on Lys20 of the amidated 34-residue chain.",
      },
      paper("preclinical", 40479843, "Dong et al., EBioMedicine", "2025-06-06",
        "In male diabetic mice, the mazdutide group performed better on the study’s behavioral tests of cognition than the dulaglutide group."),
      paper("clinical", 38092790, "Ji et al., Nature Communications", "2023-12-14",
        "In a randomized phase 2 study of 248 adults in China, mean weight changes at week 24 ranged from −6.7% to −11.3% across mazdutide groups, compared with +1.0% with placebo.",
        "This trial compared weight change against placebo. It cannot establish a cognitive effect in humans or a ranking against other peptides."),
      mazdutideDiabetesTrial,
    ],
  },
  {
    lastReviewed: "2026-12-14",
    slug: "retatrutide", name: "Retatrutide", aliases: ["LY3437943", "LY-3437943"],
    kind: "peptide", molecularClass: "metabolic", part: "research_peptides", market: "research_use_only",
    overview: "Retatrutide · Registry structure, receptor assays and phase 2 studies of weight and glucose control.",
    claims: [
      {
        id: "retatrutide-identity", tier: "reference", date: "2026-08-11", checkedOn: catalogReview,
        source: "NCATS GSRS, retatrutide, UNII NOP2Y096GV. Record last edited.",
        url: "https://gsrs.ncats.nih.gov/api/v1/substances/52f7c547-14ed-454d-9bc2-c9137d0b5922?view=full",
        scope: "Systematic name and protein subunit 1. αMeLeu denotes α-methylleucine.",
        sequence: "Tyr-Aib-Gln-Gly-Thr-Phe-Thr-Ser-Asp-Tyr-Ser-Ile-αMeLeu-Leu-Asp-Lys-Lys-Ala-Gln-Aib-Ala-Phe-Ile-Glu-Tyr-Leu-Leu-Glu-Gly-Gly-Pro-Ser-Ser-Gly-Ala-Pro-Pro-Pro-Ser-NH2",
        text: "The GSRS systematic name places the fatty diacid linker on the second of two adjacent lysines, Lys17.",
      },
      paper("preclinical", 35985340, "Coskun et al., Cell Metabolism", "2022-08-18",
        "In vitro, LY3437943 showed greater activity at the GIP receptor than at either the GLP-1 or glucagon receptor."),
      paper("clinical", 37366315, "Jastreboff et al., NEJM", "2023-06-26",
        "In a phase 2 trial of 338 adults, estimated mean body weight changes at week 24 ranged from −7.2% to −17.5% across retatrutide groups, compared with −1.6% for placebo.",
        "The trial compared retatrutide with placebo. It does not establish superiority to semaglutide or tirzepatide."),
      retatrutideDiabetesTrial,
    ],
  },
  {
    lastReviewed: "2026-12-16",
    slug: "ghk-cu", name: "GHK-Cu", aliases: ["Copper tripeptide", "Gly-His-Lys-Cu(II)", "Copper tripeptide-1"],
    kind: "peptide", molecularClass: "named", part: "research_peptides", market: "research_use_only",
    overview: "GHK-Cu · Copper complex identity, fibroblast experiments and human skin studies.",
    claims: [
      structure("ghk-cu-identity", 139035031, "Gly-His-Lys",
        "GHK-Cu is a complex of copper(II) with the tripeptide glycyl-L-histidyl-L-lysine."),
      paper("preclinical", 3169264, "Maquart et al., FEBS Letters", "1988-10",
        "GHK-Cu stimulated collagen synthesis in fibroblast cultures."),
      checkedStudy(17147644, "Mulder et al., Wound Repair and Regeneration", "1994-10",
        "A randomized study of diabetic neuropathic ulcers reported greater median plantar ulcer area closure with a GHK-Cu gel than with vehicle under standardized wound care.",
        "Median area change does not tell us how many people achieved complete wound closure.", "2026-12-16"),
      checkedStudy(16847171, "Miller et al., Archives of Facial Plastic Surgery", "2006-07",
        "In a randomized study with 13 completers after laser resurfacing, blinded observers found no significant difference in time to resolution of redness with a GHK-Cu skin regimen.",
        "This small study concerned redness after a specific procedure. The fibroblast finding alone cannot establish a cosmetic effect in people.", "2026-12-16"),
    ],
  },
];

export function reviewEntry(entry: CatalogEntry): Compound {
  const extra = studies[entry.slug] ?? [];
  const claims = [...entry.claims, ...extra];
  const regulatory = regulatoryClaims[entry.slug] ?? [];
  const additional = additionalStudies[entry.slug];
  if (additional) claims.push(humanClaim(additional));
  const study = humanStudies[entry.slug];
  if (study) claims.push(humanClaim(study));
  const architecture = [...(architectureClaims[entry.slug] ?? []), ...structuralClaims(entry.slug)];
  claims.push(...regulatory, ...architecture);
  const reviewed = [...regulatory, ...architecture].map(claim => claim.checkedOn!).sort().at(-1) ?? (study ? "2026-12-16" : entry.lastReviewed ?? catalogReview);
  // A later review of the entry itself outranks the shared review dates.
  return { ...entry, claims, lastReviewed: entry.lastReviewed && entry.lastReviewed > reviewed ? entry.lastReviewed : reviewed };
}
