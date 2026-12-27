import { citedClaims, type Compound } from "./compound";
import { regulatoryRecord } from "./regulatory";

/** A claim ID on the same record, with the link text readers see. */
type Citation = readonly [claimId: string, label: string];

export type SummarySentence =
  | { text: string; cites: readonly [Citation, ...Citation[]] }
  /** Describes what the record holds, such as a missing label. It cites no source. */
  | { text: string; aboutRecord: true };

export type CompoundSummary = {
  /** Date the published summary last changed. */
  edited: string;
  identity: readonly SummarySentence[];
  status: readonly SummarySentence[];
  humanEvidence: readonly SummarySentence[];
  unknown: readonly SummarySentence[];
};

export const summarySections = [
  ["identity", "What it is"],
  ["status", "U.S. status"],
  ["humanEvidence", "Best human evidence"],
  ["unknown", "What’s unknown"],
] as const;

export const noHumanStudy = "No human study is cited in this record.";

const summaries: Partial<Record<string, CompoundSummary>> = {
  semaglutide: {
    edited: "2026-12-26",
    identity: [
      { text: "Semaglutide is a 31-amino-acid peptide with a fatty acid chain attached.", cites: [["semaglutide-identity", "PubChem"]] },
      { text: "It activates the GLP-1 receptor.", cites: [["semaglutide-wegovy", "Wegovy label"]] },
    ],
    status: [
      { text: "Ozempic is approved for adults with type 2 diabetes, to control blood sugar and to lower cardiovascular and kidney risk in some.", cites: [["semaglutide-label", "Ozempic label"]] },
      { text: "Wegovy is approved for long-term weight reduction, cardiovascular risk and a fatty liver disease called MASH, each in specific groups.", cites: [["semaglutide-wegovy", "Wegovy label"]] },
    ],
    humanEvidence: [
      { text: "STEP 1 enrolled 1,961 adults with overweight or obesity but no diabetes.", cites: [["semaglutide-step1", "STEP 1"]] },
      { text: "At 68 weeks, body weight had changed by an average of −14.9% with semaglutide and −2.4% with placebo, both alongside lifestyle changes.", cites: [["semaglutide-step1", "STEP 1"]] },
    ],
    unknown: [
      { text: "STEP 1 left out people with diabetes, so its weight result may not apply to them.", cites: [["semaglutide-step1", "STEP 1"]] },
      { text: "Group averages can’t predict one person’s result.", cites: [["pmid-40353578", "SURMOUNT-5"]] },
    ],
  },
  "bpc-157": {
    edited: "2026-12-26",
    identity: [
      { text: "BPC-157 is a peptide made of 15 amino acids.", cites: [["bpc-157-pubchem", "PubChem"]] },
      { text: "In a laboratory study, it increased the movement of cultured rat tendon cells.", cites: [["pmid-21030672", "Cell study"]] },
    ],
    status: [
      { text: "This record cites no U.S. label or FDA approval for BPC-157. The catalog lists it as research use only.", aboutRecord: true },
    ],
    humanEvidence: [
      { text: "The only human study cited here is a phone survey of people who had received knee injections, with no placebo or untreated group.", cites: [["pmid-34324435", "Knee survey"]] },
      { text: "Of 12 people who received BPC-157 alone, 11 reported less knee pain.", cites: [["pmid-34324435", "Knee survey"]] },
    ],
    unknown: [
      { text: "The survey can’t show whether BPC-157 caused the improvement or repaired any tissue.", cites: [["pmid-34324435", "Knee survey"]] },
    ],
  },
  tirzepatide: {
    edited: "2026-12-26",
    identity: [
      { text: "Tirzepatide is a 39-amino-acid peptide with a fatty acid chain attached.", cites: [["tirzepatide-identity", "PubChem"]] },
      { text: "It activates the GIP and GLP-1 receptors.", cites: [["tirzepatide-mounjaro", "Mounjaro label"]] },
    ],
    status: [
      { text: "Mounjaro is approved, alongside diet and exercise, to improve blood sugar control in people aged 10 and older with type 2 diabetes.", cites: [["tirzepatide-mounjaro", "Mounjaro label"]] },
      { text: "Zepbound is approved for long-term weight reduction and for moderate to severe obstructive sleep apnea, each in specific groups of adults.", cites: [["tirzepatide-zepbound", "Zepbound label"]] },
    ],
    humanEvidence: [
      { text: "SURPASS-2 compared tirzepatide with semaglutide in 1,879 people with type 2 diabetes.", cites: [["pmid-34170647", "SURPASS-2"]] },
      { text: "At 40 weeks, HbA1c, a measure of average blood sugar, had fallen by 2.01 to 2.30 percentage points with tirzepatide and 1.86 with semaglutide.", cites: [["pmid-34170647", "SURPASS-2"]] },
    ],
    unknown: [
      { text: "SURPASS-2 can’t rank the two drugs for other groups or outcomes.", cites: [["pmid-34170647", "SURPASS-2"]] },
    ],
  },
  retatrutide: {
    edited: "2026-12-26",
    identity: [
      { text: "Retatrutide is a 39-amino-acid peptide with a fatty acid chain attached.", cites: [["retatrutide-identity", "GSRS"]] },
      { text: "In laboratory tests, it activated the GIP, GLP-1 and glucagon receptors.", cites: [["pmid-35985340", "Receptor study"]] },
    ],
    status: [
      { text: "This record cites no U.S. label or FDA approval for retatrutide. The catalog lists it as research use only.", aboutRecord: true },
    ],
    humanEvidence: [
      { text: "A phase 2 trial compared retatrutide with placebo in 338 adults with obesity, or with overweight and a weight-related condition.", cites: [["pmid-37366315", "Phase 2 trial"]] },
      { text: "At 24 weeks, average body weight had changed by −7.2% to −17.5% across the retatrutide groups and −1.6% with placebo.", cites: [["pmid-37366315", "Phase 2 trial"]] },
    ],
    unknown: [
      { text: "The trial did not compare retatrutide with semaglutide or tirzepatide, so it can’t show which lowers weight more.", cites: [["pmid-37366315", "Phase 2 trial"]] },
    ],
  },
  liraglutide: {
    edited: "2026-12-26",
    identity: [
      { text: "Liraglutide is a 31-amino-acid peptide with a fatty acid chain attached.", cites: [["liraglutide-identity", "GSRS"]] },
      { text: "It activates the GLP-1 receptor.", cites: [["liraglutide-saxenda", "Saxenda label"]] },
    ],
    status: [
      { text: "Victoza is approved for type 2 diabetes, to control blood sugar from age 10 and to lower cardiovascular risk in adults with cardiovascular disease.", cites: [["liraglutide-victoza", "Victoza label"]] },
      { text: "Saxenda is approved for long-term weight reduction in specific groups aged 12 and older.", cites: [["liraglutide-saxenda", "Saxenda label"]] },
    ],
    humanEvidence: [
      { text: "LEADER followed 9,340 people with type 2 diabetes and high cardiovascular risk for a median of 3.8 years.", cites: [["pmid-27295427", "LEADER"]] },
      { text: "Cardiovascular death, nonfatal heart attack or nonfatal stroke occurred in 13.0% with liraglutide and 14.9% with placebo.", cites: [["pmid-27295427", "LEADER"]] },
    ],
    unknown: [
      { text: "That result combines three outcomes, so it can’t show the effect on each one separately.", cites: [["pmid-27295427", "LEADER"]] },
    ],
  },
  "tb-500": {
    edited: "2026-12-26",
    identity: [
      { text: "TB-500 is a peptide made of seven amino acids.", cites: [["tb-500-pubchem", "PubChem"]] },
      { text: "Researchers who tested a TB-500 product found that it contained a fragment of the human protein thymosin beta-4.", cites: [["pmid-22962027", "Product analysis"]] },
    ],
    status: [
      { text: "This record cites no U.S. label or FDA approval for TB-500. The catalog lists it as research use only.", aboutRecord: true },
    ],
    humanEvidence: [
      { text: noHumanStudy, aboutRecord: true },
    ],
    unknown: [
      { text: "In a wound test on cultured cells, only a breakdown product of TB-500 had a significant effect.", cites: [["pmid-38382158", "Cell study"]] },
      { text: "That test can’t show whether TB-500 helps wounds or injuries heal in people.", cites: [["pmid-38382158", "Cell study"]] },
    ],
  },
  "ghk-cu": {
    edited: "2026-12-26",
    identity: [
      { text: "GHK-Cu is copper bound to a chain of three amino acids: glycine, histidine and lysine.", cites: [["ghk-cu-identity", "PubChem"]] },
      { text: "It increased collagen production in cultured cells.", cites: [["pmid-3169264", "Cell study"]] },
    ],
    status: [
      { text: "This record cites no U.S. label or FDA approval for GHK-Cu. The catalog lists it as research use only.", aboutRecord: true },
    ],
    humanEvidence: [
      { text: "A randomized study tested a GHK-Cu gel on diabetic foot ulcers, with standard wound care in both groups.", cites: [["pmid-17147644", "Ulcer study"]] },
      { text: "Median closure of the ulcer area was 98.5% with GHK-Cu and 60.8% with a gel that lacked it.", cites: [["pmid-17147644", "Ulcer study"]] },
    ],
    unknown: [
      { text: "The abstract gives no group sizes, and median closure doesn’t show how many people healed completely.", cites: [["pmid-17147644", "Ulcer study"]] },
      { text: "In 13 people who completed a laser skin study, GHK-Cu did not significantly speed the fading of redness.", cites: [["pmid-16847171", "Laser study"]] },
    ],
  },
  "cjc-1295": {
    edited: "2026-12-26",
    identity: [
      { text: "CJC-1295 is a 30-amino-acid peptide based on a fragment of growth hormone-releasing hormone.", cites: [["cjc-1295-sequence", "PubChem"], ["pmid-15817669", "Rat study"]] },
    ],
    status: [
      { text: "This record cites no U.S. label or FDA approval for CJC-1295. The catalog lists it as research use only.", aboutRecord: true },
    ],
    humanEvidence: [
      { text: "Two trials compared CJC-1295 with placebo in healthy adults.", cites: [["pmid-16352683", "Hormone trials"]] },
      { text: "After one injection, average growth hormone stayed raised for at least six days and IGF-1 for 9 to 11 days.", cites: [["pmid-16352683", "Hormone trials"]] },
      { text: "In the first trial, 33 of 35 people given CJC-1295 and two of seven given placebo reported adverse events.", cites: [["cjc-study-one-events", "FDA review"]] },
    ],
    unknown: [
      { text: "The trials measured hormones and adverse events.", cites: [["pmid-16352683", "Hormone trials"]] },
      { text: "They can’t show a health benefit, and they don’t cover peptides described as “without DAC.”", cites: [["pmid-16352683", "Hormone trials"]] },
    ],
  },
  ipamorelin: {
    edited: "2026-12-26",
    identity: [
      { text: "Ipamorelin is a peptide made of five amino acids.", cites: [["ipamorelin-pubchem", "PubChem"]] },
      { text: "It triggered growth hormone release from rat pituitary cells.", cites: [["pmid-9849822", "Cell study"]] },
    ],
    status: [
      { text: "This record cites no U.S. label or FDA approval for ipamorelin. The catalog lists it as research use only.", aboutRecord: true },
    ],
    humanEvidence: [
      { text: "A phase 2 trial compared ipamorelin with placebo in 114 adults recovering from bowel surgery.", cites: [["pmid-25331030", "Phase 2 trial"]] },
      { text: "Median time to tolerate a solid meal was 25.3 hours with ipamorelin and 32.6 with placebo.", cites: [["pmid-25331030", "Phase 2 trial"]] },
      { text: "The difference was not statistically significant.", cites: [["pmid-25331030", "Phase 2 trial"]] },
    ],
    unknown: [
      { text: "That result doesn’t show that the two work equally well.", cites: [["pmid-25331030", "Phase 2 trial"]] },
      { text: "The trial studied recovery after surgery, not muscle or body fat.", cites: [["pmid-25331030", "Phase 2 trial"]] },
    ],
  },
  tesamorelin: {
    edited: "2026-12-26",
    identity: [
      { text: "Tesamorelin is a synthetic, 44-amino-acid version of growth hormone-releasing factor.", cites: [["tesamorelin-identity", "Egrifta WR label"]] },
      { text: "It is not growth hormone.", cites: [["tesamorelin-identity", "Egrifta WR label"]] },
    ],
    status: [
      { text: "Egrifta WR is approved to reduce excess abdominal fat in adults with HIV and lipodystrophy.", cites: [["tesamorelin-indication", "Egrifta WR label"]] },
      { text: "The label says it is not for weight loss management.", cites: [["tesamorelin-indication", "Egrifta WR label"]] },
    ],
    humanEvidence: [
      { text: "Two phase 3 trials compared tesamorelin with placebo in 806 adults with HIV and excess abdominal fat.", cites: [["pmid-20554713", "Phase 3 trials"]] },
      { text: "At 26 weeks, the average area of visceral fat, which surrounds the organs, had changed by −24 cm² with tesamorelin and +2 cm² with placebo.", cites: [["pmid-20554713", "Phase 3 trials"]] },
    ],
    unknown: [
      { text: "The trials can’t show whether tesamorelin causes general weight loss or helps people without HIV.", cites: [["pmid-20554713", "Phase 3 trials"]] },
    ],
  },
  sermorelin: {
    edited: "2026-12-26",
    identity: [
      { text: "Sermorelin is a peptide that matches the first 29 amino acids of human growth hormone-releasing factor.", cites: [["sermorelin-sequence", "PubChem"]] },
    ],
    status: [
      { text: "The catalog lists sermorelin as discontinued.", aboutRecord: true },
      { text: "In 2013, FDA determined that the brand Geref was not withdrawn for safety or effectiveness reasons.", cites: [["sermorelin-fda-notice", "FDA notice"]] },
      { text: "That notice does not approve any sermorelin product sold today.", cites: [["sermorelin-fda-notice", "FDA notice"]] },
    ],
    humanEvidence: [
      { text: "An open-label study treated 110 children with growth hormone deficiency and analyzed growth in 86.", cites: [["pmid-8772599", "Growth study"]] },
      { text: "Their average growth rate rose from 4.1 cm a year before treatment to 7.2 cm a year at 12 months.", cites: [["pmid-8772599", "Growth study"]] },
    ],
    unknown: [
      { text: "The study had no separate comparison group, and it can’t show any effect in adults.", cites: [["pmid-8772599", "Growth study"]] },
    ],
  },
  "melanotan-ii": {
    edited: "2026-12-26",
    identity: [
      { text: "Melanotan II is a ring-shaped peptide made of seven amino acids.", cites: [["melanotan-ii-pubchem", "PubChem"]] },
      { text: "It is a synthetic relative of the hormone alpha-MSH.", cites: [["pmid-8637402", "Pigment study"]] },
    ],
    status: [
      { text: "This record cites no U.S. label or FDA approval for Melanotan II. The catalog lists it as research use only.", aboutRecord: true },
    ],
    humanEvidence: [
      { text: "A crossover study tested Melanotan II and placebo in ten men with erectile dysfunction.", cites: [["pmid-9679884", "Crossover study"]] },
      { text: "Penile tip rigidity stayed above 80% for an average of 38 minutes with Melanotan II and three minutes with placebo.", cites: [["pmid-9679884", "Crossover study"]] },
    ],
    unknown: [
      { text: "Monitoring lasted six hours, so the study can’t show lasting benefit.", cites: [["pmid-9679884", "Crossover study"]] },
      { text: "In a separate pilot, two of three volunteers had increased skin pigment.", cites: [["pmid-8637402", "Pigment study"]] },
      { text: "That is too few people to judge long-term safety.", cites: [["pmid-8637402", "Pigment study"]] },
    ],
  },
  bremelanotide: {
    edited: "2026-12-26",
    identity: [
      { text: "Bremelanotide is a ring-shaped peptide made of seven amino acids.", cites: [["bremelanotide-sequence", "PubChem"]] },
    ],
    status: [
      { text: "Vyleesi is approved for premenopausal women with acquired, generalized hypoactive sexual desire disorder, meaning low sexual desire that causes distress.", cites: [["bremelanotide-label", "Vyleesi label"]] },
      { text: "The label excludes men, postmenopausal women and use to enhance sexual performance.", cites: [["bremelanotide-label", "Vyleesi label"]] },
    ],
    humanEvidence: [
      { text: "Two phase 3 trials randomized 1,267 premenopausal women with this disorder to bremelanotide or placebo.", cites: [["pmid-31599840", "Phase 3 trials"]] },
      { text: "Over 24 weeks, desire scores rose by 0.35 points more with bremelanotide, on a scale from 1.2 to 6.", cites: [["pmid-31599840", "Phase 3 trials"]] },
    ],
    unknown: [
      { text: "The results can’t be applied to other groups or to the related peptide Melanotan II.", cites: [["pmid-31599840", "Phase 3 trials"]] },
    ],
  },
  semax: {
    edited: "2026-12-26",
    identity: [
      { text: "Semax is a peptide made of seven amino acids.", cites: [["semax-pubchem", "PubChem"]] },
      { text: "In rats, it raised levels of a brain protein called BDNF.", cites: [["pmid-16996037", "Rat study"]] },
    ],
    status: [
      { text: "This record cites no U.S. label or FDA approval for Semax. The catalog lists it as research use only.", aboutRecord: true },
    ],
    humanEvidence: [
      { text: "A 2002 report described people with peptic ulcers that had resisted treatment.", cites: [["pmid-12459874", "Ulcer report"]] },
      { text: "At 14 days, ulcers had healed in 89.5% given Semax with other medicines and 30.8% of controls.", cites: [["pmid-12459874", "Ulcer report"]] },
    ],
    unknown: [
      { text: "The abstract gives no group sizes, and the report can’t separate the effect of Semax from the other medicines.", cites: [["pmid-12459874", "Ulcer report"]] },
      { text: "A brain scan study of 52 healthy people can’t show whether Semax improves memory.", cites: [["pmid-32342318", "Scan study"]] },
    ],
  },
  selank: {
    edited: "2026-12-26",
    identity: [
      { text: "Selank is a peptide made of seven amino acids.", cites: [["selank-pubchem", "PubChem"]] },
      { text: "In rats, it changed gene activity in the brain’s frontal cortex.", cites: [["pmid-26924987", "Rat study"]] },
    ],
    status: [
      { text: "This record cites no U.S. label or FDA approval for Selank. The catalog lists it as research use only.", aboutRecord: true },
    ],
    humanEvidence: [
      { text: "A study of 62 people with generalized anxiety disorder or neurasthenia compared Selank with the drug medazepam.", cites: [["pmid-18454096", "Medazepam study"]] },
      { text: "Changes in anxiety symptoms were similar in both groups.", cites: [["pmid-18454096", "Medazepam study"]] },
    ],
    unknown: [
      { text: "Similar results don’t show that the two work equally well or that Selank works better than placebo.", cites: [["pmid-18454096", "Medazepam study"]] },
      { text: "In a 70-person study, 40% responded to Selank plus phenazepam and 23% to phenazepam alone.", cites: [["pmid-26356395", "Add-on study"]] },
      { text: "The difference was not statistically significant.", cites: [["pmid-26356395", "Add-on study"]] },
    ],
  },
  "mots-c": {
    edited: "2026-12-26",
    identity: [
      { text: "MOTS-c is a peptide made of 16 amino acids.", cites: [["mots-c-pubchem", "PubChem"]] },
      { text: "The body makes it from instructions in mitochondrial DNA.", cites: [["pmid-33473109", "Exercise study"]] },
      { text: "In mice fed a high-fat diet, it prevented insulin resistance.", cites: [["pmid-25738459", "Mouse study"]] },
    ],
    status: [
      { text: "This record cites no U.S. label or FDA approval for MOTS-c. The catalog lists it as research use only.", aboutRecord: true },
    ],
    humanEvidence: [
      { text: "The cited human study gave nobody MOTS-c.", cites: [["pmid-33473109", "Exercise study"]] },
      { text: "It measured the body’s own MOTS-c in ten inactive young men.", cites: [["pmid-33473109", "Exercise study"]] },
      { text: "Levels in muscle and blood rose with cycling, compared with each man’s starting level.", cites: [["pmid-33473109", "Exercise study"]] },
    ],
    unknown: [
      { text: "The study can’t show what taking MOTS-c would do for exercise performance or lifespan.", cites: [["pmid-33473109", "Exercise study"]] },
    ],
  },
  "thymosin-alpha-1": {
    edited: "2026-12-26",
    identity: [
      { text: "Thymosin alpha-1 is a peptide made of 28 amino acids.", cites: [["thymosin-alpha-1-sequence", "PubChem"]] },
      { text: "In laboratory tests, it changed proteins made by immune cells called dendritic cells.", cites: [["pmid-38149577", "Cell study"]] },
    ],
    status: [
      { text: "This record cites no U.S. label or FDA approval for thymosin alpha-1. The catalog lists it as research use only.", aboutRecord: true },
    ],
    humanEvidence: [
      { text: "The TESTS trial compared thymosin alpha-1 with placebo in 1,089 adults with sepsis.", cites: [["pmid-39814420", "TESTS"]] },
      { text: "By day 28, 23.4% had died with thymosin alpha-1 and 24.1% with placebo.", cites: [["pmid-39814420", "TESTS"]] },
      { text: "The trial found no clear survival benefit.", cites: [["pmid-39814420", "TESTS"]] },
    ],
    unknown: [
      { text: "An earlier sepsis trial recorded deaths in 26.0% with thymosin alpha-1 and 35.0% without it, but its confidence interval still allowed for no difference.", cites: [["pmid-23327199", "ETASS"]] },
    ],
  },
  hgh: {
    edited: "2026-12-26",
    identity: [
      { text: "Human growth hormone is a protein made of 191 amino acids.", cites: [["hgh-uniprot-identity", "UniProt"]] },
    ],
    status: [
      { text: "Humatrope is approved for several causes of short stature or growth failure in children, including growth hormone deficiency and Turner syndrome.", cites: [["hgh-label", "Humatrope label"]] },
      { text: "It is also approved for adults with growth hormone deficiency.", cites: [["hgh-label", "Humatrope label"]] },
    ],
    humanEvidence: [
      { text: "A one-year trial assigned 24 adolescents with severe growth hormone deficiency to continue or stop treatment.", cites: [["pmid-12679453", "Bone trial"]] },
      { text: "Bone mineral content rose by a median of 6.0% with continued treatment and 2.4% without it.", cites: [["pmid-12679453", "Bone trial"]] },
      { text: "The difference was not statistically significant.", cites: [["pmid-12679453", "Bone trial"]] },
    ],
    unknown: [
      { text: "The trial can’t show whether treatment prevents fractures.", cites: [["pmid-12679453", "Bone trial"]] },
      { text: "A related study of adolescents can’t establish a benefit in healthy adults.", cites: [["pmid-15292323", "IGF-1 study"]] },
    ],
  },
  "igf-1": {
    edited: "2026-12-26",
    identity: [
      { text: "IGF-1 is a 70-amino-acid protein in the insulin family.", cites: [["igf1-uniprot", "UniProt"]] },
    ],
    status: [
      { text: "Increlex (mecasermin) is approved for growth failure in children aged 2 and older with severe primary IGF-1 deficiency.", cites: [["igf1-mecasermin", "Increlex label"]] },
      { text: "It is also approved for children in that age range with a growth hormone gene deletion who have antibodies that block growth hormone.", cites: [["igf1-mecasermin", "Increlex label"]] },
    ],
    humanEvidence: [
      { text: "A study followed 76 children with severe IGF-1 deficiency caused by insensitivity to growth hormone.", cites: [["pmid-17192294", "Growth study"]] },
      { text: "Their average growth rate rose from 2.8 cm a year before treatment to 8.0 cm in the first year.", cites: [["pmid-17192294", "Growth study"]] },
    ],
    unknown: [
      { text: "The study compared the children with their own earlier growth, not with a separate untreated group.", cites: [["pmid-17192294", "Growth study"]] },
      { text: "It did not test Long R3 IGF-1 or other altered forms.", cites: [["pmid-17192294", "Growth study"]] },
    ],
  },
  insulin: {
    edited: "2026-12-26",
    identity: [
      { text: "Human insulin is a hormone made of two linked chains, with 21 and 30 amino acids.", cites: [["insulin-uniprot", "UniProt"]] },
    ],
    status: [
      { text: "Humulin R, a brand of human insulin, is approved to improve blood sugar control in adults and children with diabetes.", cites: [["insulin-humulin", "Humulin R label"]] },
    ],
    humanEvidence: [
      { text: "A six-month crossover trial compared regular human insulin with insulin lispro in 1,008 people with insulin-dependent diabetes.", cites: [["pmid-9000704", "Crossover trial"]] },
      { text: "They averaged 7.2 low blood sugar episodes per 30 days with human insulin and 6.4 with insulin lispro.", cites: [["pmid-9000704", "Crossover trial"]] },
    ],
    unknown: [
      { text: "Participants knew which insulin they were using, and its timing around meals differed.", cites: [["pmid-9000704", "Crossover trial"]] },
      { text: "Either could have affected the result.", cites: [["pmid-9000704", "Crossover trial"]] },
    ],
  },
};

export function summarySentences(summary: CompoundSummary) {
  return summarySections.flatMap(([key]) => summary[key]);
}

/** Throws during the build when a sentence cites a claim the record does not hold. */
export function checkSummary(compound: Compound, summary: CompoundSummary) {
  const fail = (reason: string) => { throw new Error(`Summary for ${compound.slug}: ${reason}`); };
  const filed = new Map(citedClaims(compound).filter(claim => !claim.placeholder).map(claim => [claim.id, claim]));
  for (const [key] of summarySections) if (!summary[key].length) fail(`${key} is empty`);
  for (const sentence of summarySentences(summary)) {
    if ("aboutRecord" in sentence) continue;
    if (!sentence.cites.length) fail(`no claim for "${sentence.text}"`);
    for (const [id] of sentence.cites) if (!filed.has(id)) fail(`missing claim ${id}`);
  }
  // A statement about the record has to match the record.
  if (summary.status.every(sentence => "aboutRecord" in sentence) && regulatoryRecord(compound).documents.length) {
    fail("status cites none of the regulatory documents on file");
  }
  const clinical = [...filed.values()].some(claim => claim.tier === "clinical");
  const saysNone = summary.humanEvidence.some(sentence => sentence.text === noHumanStudy);
  if (saysNone && clinical) fail("a human study is on file");
  if (!saysNone && summary.humanEvidence.some(sentence => "aboutRecord" in sentence)) fail("human evidence needs a claim");
  return summary;
}

export function compoundSummary(compound: Compound) {
  const summary = summaries[compound.slug];
  return summary && checkSummary(compound, summary);
}

/** Edit date alone, for page metadata. */
export const summaryEdited = (slug: string) => summaries[slug]?.edited;
export const summarySlugs = Object.keys(summaries);
