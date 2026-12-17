import type { Claim } from "./compound";
import type { TrialChart } from "./trial-charts";

type Study = {
  pmid: string;
  source: string;
  year: string;
  text: string;
  limitation: string;
  chart?: Pick<TrialChart, "title" | "unit" | "decimals" | "scaleEnd" | "groups" | "table"> & {
    population: string;
    participants: number | null;
  };
};

const brainFerritin = {
  pmid: "17275395", source: "Koziorowski et al., Parkinsonism Relat Disord", year: "2007",
  limitation: "The study compared 10 Parkinson’s disease cases, 6 incidental Lewy body cases and 20 controls. These measurements apply to one brain region. They cannot establish causation or predict serum ferritin.",
};

const brainMeasurement = {
  population: "Parkinson’s disease and incidental Lewy bodies", participants: 36, unit: " ng/mg", decimals: 1,
} as const;

export const humanStudies: Readonly<Record<string, Study>> = {
  "kit-ligand": {
    pmid: "35023029",
    source: "Mashayekhi et al., Metab Brain Dis",
    year: "2022",
    text: "Researchers compared 95 people with autism spectrum disorder and 82 age-matched controls. Serum stem cell factor did not differ significantly (P = 0.88).",
    limitation: "The same study measured soluble KIT, a receptor. Its results describe a different protein.",
    chart: {
      title: "Serum stem cell factor", population: "Neurodevelopment", participants: 177,
      unit: " ng/mL", decimals: 2, scaleEnd: 3.5, groups: [["Autism spectrum disorder", 3.41], ["Controls", 3.45]],
    },
  },
  thrombopoietin: {
    pmid: "15776003",
    source: "Aly et al., J Perinatol",
    year: "2005",
    text: "A prospective study found no significant day-one difference in thrombopoietin between 32 newborns with asphyxia and 30 controls (P = 0.2).",
    limitation: "The comparison covers the first day only. Later measurements address a different stage of recovery.",
    chart: {
      title: "Serum thrombopoietin on the first day of life", population: "Newborns", participants: 62,
      unit: " pg/mL", decimals: 1, scaleEnd: 1000, groups: [["Asphyxia", 900.2], ["Controls", 726.6]],
    },
  },
  bdnf: {
    pmid: "26548545",
    source: "Wysokiński et al., Nord J Psychiatry",
    year: "2016",
    text: "Among 53 hospitalized adults with schizophrenia, 17 met criteria for depression. Their serum BDNF was lower than in the other 36 patients (P = 0.045).",
    limitation: "The comparison excludes the separate healthy group. It cannot establish whether depression caused the difference.",
    chart: {
      title: "Serum BDNF by depression status", population: "Schizophrenia", participants: 53,
      unit: " ng/mL", decimals: 2, scaleEnd: 25.0, groups: [["With depression", 18.82], ["Without depression", 22.1]],
    },
  },
  ngf: {
    pmid: "24793757",
    source: "Liu et al., Psychiatry Res",
    year: "2014",
    text: "A study of 70 people experiencing a manic episode and 50 healthy controls reported higher mean serum NGF in the patient group.",
    limitation: "The measurements varied widely within groups. A single serum sample cannot establish the course of a mood episode.",
    chart: {
      title: "Mean serum nerve growth factor during mania", population: "Bipolar disorder", participants: 120,
      unit: " pg/mL", decimals: 2, scaleEnd: 70, groups: [["Manic episode", 61.38], ["Controls", 36.34]],
    },
  },
  prolactin: {
    pmid: "27334805",
    source: "Petrikis et al., Int J Psychiatry Clin Pract",
    year: "2016",
    text: "Median serum prolactin was higher in 40 people with newly diagnosed psychotic disorders before medication than in 40 age- and sex-matched controls (P = 0.011).",
    limitation: "The observed ranges overlapped. These values cannot predict an individual response to medication.",
    chart: {
      title: "Median serum prolactin at diagnosis", population: "Psychotic disorders", participants: 80,
      unit: " ng/mL", decimals: 1, scaleEnd: 14.0, groups: [["Patients", 12.5], ["Controls", 8.6]],
    },
  },
  "relaxin-1": {
    pmid: "31231242",
    source: "Simon et al., Front Physiol",
    year: "2019",
    text: "A serum immunoassay gave higher mean relaxin-1 readings in 47 people awaiting heart transplantation for ischemic heart failure than in healthy controls.",
    limitation: "The methods list 36 controls. Antibodies can bind other targets, so these readings depend on assay specificity. A later mass spectrometry study (PMID 38739617) could not detect relaxin-1 in its samples.",
    chart: {
      title: "Mean serum relaxin-1 immunoassay readings", population: "Ischemic heart failure", participants: 83,
      unit: " pg/mL", decimals: 0, scaleEnd: 800, groups: [["Heart failure", 702], ["Healthy controls", 44]],
      table: { label: "Full text · Study population and assay", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6558211/" },
    },
  },
  "parathyroid-hormone": {
    pmid: "16902309",
    source: "Muscarella et al., Horm Res",
    year: "2006",
    text: "In a study of 59 medical patients and 207 blood donors, patients had higher serum parathyroid hormone at admission (P < 0.01).",
    limitation: "The patients were older on average. Age and differences in health could affect this comparison.",
    chart: {
      title: "Serum parathyroid hormone at hospital admission", population: "Hospital patients and blood donors", participants: 266,
      unit: " pg/mL", decimals: 1, scaleEnd: 80, groups: [["Hospital patients", 73.9], ["Blood donors", 53.4]],
    },
  },
  "igfbp-1": {
    pmid: "28143425",
    source: "Feng et al., BMC Cancer",
    year: "2017",
    text: "Serum IGFBP-1 was higher in 142 patients with nasopharyngeal carcinoma than in 128 healthy controls (P < 0.001).",
    limitation: "The authors also examined the ratio of IGFBP-1 to IGF-1. The concentrations shown here cannot establish prognosis.",
    chart: {
      title: "Serum IGFBP-1 in nasopharyngeal cancer", population: "Nasopharyngeal carcinoma", participants: 270,
      unit: " μg/L", decimals: 2, scaleEnd: 60, groups: [["Patients", 55.23], ["Controls", 32.08]],
    },
  },
  "igfbp-3": {
    pmid: "31218761",
    source: "Hou et al., J Clin Lab Anal",
    year: "2019",
    text: "Researchers found lower serum IGFBP-3 among 70 colorectal cancer patients than among 50 healthy volunteers (P < 0.05).",
    limitation: "The groups had overlapping distributions. These values do not define a screening threshold.",
    chart: {
      title: "Serum IGFBP-3 in colorectal cancer", population: "Colorectal cancer", participants: 120,
      unit: " μg/mL", decimals: 2, scaleEnd: 6, groups: [["Patients", 4.68], ["Controls", 5.44]],
    },
  },
  fgf1: {
    pmid: "35070009",
    source: "Sak et al., World J Hepatol",
    year: "2021",
    text: "Mean serum FGF1 differed across 17 healthy controls and two groups with alcohol-related cirrhosis (overall P = 0.01).",
    limitation: "Researchers pooled Child-Pugh classes A and B (37 patients) and studied class C separately (32 patients). The groups represent different people. Values varied widely within class C.",
    chart: {
      title: "Mean serum FGF1 by cirrhosis stage", population: "Alcohol-related cirrhosis", participants: 86,
      unit: " pg/mL", decimals: 2, scaleEnd: 200,
      groups: [["Healthy controls", 37.94], ["Child-Pugh A and B", 144.77], ["Child-Pugh C", 164.52]],
      table: { label: "Table 2 · Serum markers", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8727211/#T2" },
    },
  },
  fgf2: {
    pmid: "24793757",
    source: "Liu et al., Psychiatry Res",
    year: "2014",
    text: "Mean serum FGF2 was 279.09 pg/mL in 70 patients experiencing a manic episode and 275.46 pg/mL in 50 healthy controls.",
    limitation: "The reported standard deviations were 378.62 and 235.29 pg/mL. The group means conceal substantial variation.",
    chart: {
      title: "Mean serum FGF2 during mania", population: "Bipolar disorder", participants: 120,
      unit: " pg/mL", decimals: 2, scaleEnd: 300, groups: [["Manic episode", 279.09], ["Controls", 275.46]],
    },
  },
  amh: {
    pmid: "35477042",
    source: "Oncul et al., Eur J Obstet Gynecol Reprod Biol",
    year: "2022",
    text: "A retrospective study found no significant difference in AMH between 199 women with hypogonadotropic hypogonadism and 171 healthy controls (P = 0.11).",
    limitation: "The study compared hormone concentrations at one center. It did not establish equivalent fertility outcomes.",
    chart: {
      title: "Serum anti-Müllerian hormone by diagnosis", population: "Hypogonadotropic hypogonadism", participants: 370,
      unit: " ng/mL", decimals: 2, scaleEnd: 3.5, groups: [["Hypogonadism", 3.26], ["Controls", 3.15]],
    },
  },
  shbg: {
    pmid: "23393169",
    source: "Mouritsen et al., J Clin Endocrinol Metab",
    year: "2013",
    text: "A longitudinal study of 78 boys reported lower SHBG at age ten among those with at least 24 CAG repeats in the androgen receptor gene than among those with 21 to 23 repeats.",
    limitation: "The abstract gives the cohort size but omits counts for these two genetic subgroups. The relationship changed during puberty.",
    chart: {
      title: "SHBG at age ten by androgen receptor repeat length", population: "Puberty study", participants: 78,
      unit: " nmol/L", decimals: 0, scaleEnd: 140.0, groups: [["At least 24 repeats", 88.0], ["21 to 23 repeats", 125.0]],
    },
  },
  angiotensinogen: {
    pmid: "42878585",
    source: "Hintersteininger et al., Hepatol Commun",
    year: "2026",
    text: "Researchers reported lower angiotensinogen with more advanced liver disease in 50 outpatients compared with ten healthy controls.",
    limitation: "The groups included 16 compensated, 22 singly decompensated and 12 further decompensated cases. Each group included different people.",
    chart: {
      title: "Angiotensinogen across stages of liver disease", population: "Chronic liver disease", participants: 60,
      unit: " nmol/L", decimals: 1, scaleEnd: 1000, groups: [["Controls", 943.2], ["Compensated", 550.4], ["Single decompensation", 476.9], ["Further decompensation", 439.8]],
    },
  },
  renin: {
    pmid: "20427490",
    source: "Ahmed et al., J Clin Endocrinol Metab",
    year: "2010",
    text: "In 21 men with normal blood pressure, median direct renin concentration fell at weeks one and four during atenolol use.",
    limitation: "The same volunteers contributed repeated samples. Renin activity and the aldosterone-to-renin ratio are separate measurements.",
    chart: {
      title: "Median direct renin concentration during atenolol use", population: "Healthy men", participants: 21,
      unit: " mU/L", decimals: 0, scaleEnd: 40, groups: [["Baseline", 40.0], ["Week 1", 34.0], ["Week 4", 16.0]],
    },
  },
  apoa1: {
    pmid: "29447225",
    source: "Wang et al., PLoS One",
    year: "2018",
    text: "Mass spectrometry showed 21.6% lower serum apolipoprotein A-I in 95 people with Friedreich ataxia than in 95 unaffected controls.",
    limitation: "The patient comparison cannot establish a mechanism. The authors also ran separate experiments in cells.",
    chart: {
      title: "Serum apolipoprotein A-I in Friedreich ataxia", population: "Friedreich ataxia", participants: 190,
      unit: " mg/dL", decimals: 1, scaleEnd: 180.0, groups: [["Friedreich ataxia", 134.8], ["Controls", 172.1]],
    },
  },
  apoe: {
    pmid: "9058415",
    source: "Taddei et al., Neurosci Lett",
    year: "1997",
    text: "In nonfasting samples, 84 people with late-onset Alzheimer disease had more plasma ApoE per milligram of total protein than 51 controls.",
    limitation: "This comparison excludes early-onset disease. Protein abundance cannot identify a person's APOE genotype.",
    chart: {
      title: "Plasma ApoE relative to total protein", population: "Late-onset Alzheimer disease", participants: 135,
      unit: " μg/mg", decimals: 2, scaleEnd: 3.5, groups: [["Late-onset disease", 3.26], ["Controls", 2.32]],
    },
  },
  tbg: {
    pmid: "28579773",
    source: "Diao et al., Int J Chron Obstruct Pulmon Dis",
    year: "2017",
    text: "Researchers reported higher plasma thyroxine-binding globulin in people with chronic obstructive pulmonary disease than in controls.",
    limitation: "The abstract omits the group sizes. This exploratory marker study cannot establish a diagnostic cutoff for routine care.",
    chart: {
      title: "Plasma thyroxine-binding globulin in lung disease", population: "Chronic obstructive pulmonary disease", participants: null,
      unit: " μg/mL", decimals: 1, scaleEnd: 10, groups: [["COPD", 9.2], ["Controls", 6.6]],
    },
  },
  transthyretin: {
    pmid: "31822765",
    source: "Tien et al., Sci Rep",
    year: "2019",
    text: "Among participants who progressed from mild cognitive impairment to Alzheimer disease, plasma transthyretin was lower at diagnosis than at baseline (P < 0.001).",
    limitation: "Of 184 participants with impairment, 135 returned at least once. The abstract omits the size of the subgroup that progressed. Follow-up intervals varied.",
    chart: {
      title: "Plasma transthyretin during cognitive follow-up", population: "Mild cognitive impairment", participants: 184,
      unit: " μg/mL", decimals: 1, scaleEnd: 400, groups: [["Baseline", 381.9], ["At diagnosis", 328.6]],
    },
  },
  "gm-csf": {
    pmid: "35974380",
    source: "Papagoras et al., Arthritis Res Ther",
    year: "2022",
    text: "Mean serum GM-CSF was higher in 12 patients with radiographic axial spondyloarthritis than in 16 age- and sex-matched controls at baseline (P = 0.049).",
    limitation: "This small baseline comparison cannot show how well GM-CSF tracks changes in disease activity.",
    chart: {
      title: "Mean serum GM-CSF before follow-up", population: "Radiographic axial spondyloarthritis", participants: 28,
      unit: " pg/mL", decimals: 0, scaleEnd: 160.0, groups: [["Patients", 150.0], ["Controls", 62.0]],
    },
  },
  "il-3": {
    pmid: "37957650",
    source: "Akter et al., BMC Psychiatry",
    year: "2023",
    text: "Researchers reported higher serum IL-3 in 196 people with major depressive disorder than in 180 age- and sex-matched controls.",
    limitation: "Patients came from a psychiatry department and controls from the community. The study cannot establish whether IL-3 contributed to depression.",
    chart: {
      title: "Serum interleukin-3 in major depression", population: "Major depressive disorder", participants: 376,
      unit: " pg/mL", decimals: 2, scaleEnd: 1200.0, groups: [["Major depression", 1024.73], ["Controls", 911.11]],
    },
  },
  "nt-3": {
    pmid: "26548545",
    source: "Wysokiński et al., Nord J Psychiatry",
    year: "2016",
    text: "Among 53 hospitalized adults with schizophrenia, the 17 who met depression criteria had higher serum NT-3 than the other 36 (P = 0.033).",
    limitation: "Both groups had substantial variability. These are the same patients as in the accompanying BDNF analysis.",
    chart: {
      title: "Serum neurotrophin-3 by depression status", population: "Schizophrenia", participants: 53,
      unit: " pg/mL", decimals: 2, scaleEnd: 140.0, groups: [["With depression", 133.31], ["Without depression", 56.04]],
    },
  },
  "nt-4": {
    pmid: "23221923",
    source: "Dmitrzak-Weglarz et al., Neuropsychobiology",
    year: "2013",
    text: "Among Polish adolescent girls, serum neurotrophin-4 was lower in 60 patients with anorexia nervosa than in 45 healthy controls (P = 0.004).",
    limitation: "The paper reports 34.7 ± 72.5 and 58.4 ± 135.8 pg/mL. The bars show the central values. The restriction subtype overlaps the patient group and is omitted.",
    chart: {
      title: "Serum neurotrophin-4 in anorexia nervosa", population: "Adolescent girls", participants: 105,
      unit: " pg/mL", decimals: 1, scaleEnd: 70, groups: [["Anorexia nervosa", 34.7], ["Healthy controls", 58.4]],
    },
  },
  plgf: {
    pmid: "21401353",
    source: "Zakiyanov et al., Ren Fail",
    year: "2011",
    text: "Placental growth factor was higher in 45 people with reduced kidney function and 31 receiving long-term hemodialysis than in 38 age-matched controls.",
    limitation: "The study compared groups with different levels of kidney function. It cannot establish whether the marker caused cardiovascular disease.",
    chart: {
      title: "Placental growth factor by kidney function", population: "Kidney disease", participants: 114,
      unit: " pg/mL", decimals: 1, scaleEnd: 12.0, groups: [["Reduced kidney function", 10.5], ["Hemodialysis", 11.5], ["Controls", 8.1]],
    },
  },
  "vegf-b": {
    pmid: "25001655",
    source: "Sun et al., J Biol Regul Homeost Agents",
    year: "2014",
    text: "A cross-sectional study found no significant difference in serum VEGF-B between 180 people with type 2 diabetes and 62 healthy controls (P = 0.734).",
    limitation: "The study excluded patients using insulin. The finding may not extend to that group.",
    chart: {
      title: "Serum VEGF-B in type 2 diabetes", population: "Type 2 diabetes", participants: 242,
      unit: " pg/mL", decimals: 1, scaleEnd: 180.0, groups: [["Type 2 diabetes", 169.2], ["Controls", 163.5]],
    },
  },
  lactoferrin: {
    pmid: "11791096",
    source: "Thomas et al., Pediatr Infect Dis J",
    year: "2002",
    text: "Median plasma lactoferrin was higher in 71 children with sepsis without neutropenia than in 14 critically ill children without sepsis.",
    limitation: "These two groups exclude children with neutropenia. The control group also required critical care.",
    chart: {
      title: "Median plasma lactoferrin in pediatric sepsis", population: "Critically ill children", participants: 85,
      unit: " ng/mL", decimals: 0, scaleEnd: 350.0, groups: [["Sepsis without neutropenia", 332.0], ["Controls", 176.0]],
    },
  },
  transferrin: {
    pmid: "7781367",
    source: "Stites et al., Chest",
    year: "1995",
    text: "Researchers measured serum transferrin in 12 patients with respiratory failure due to COPD, six with acute respiratory distress syndrome and 15 healthy volunteers.",
    limitation: "These are serum measurements. The same study measured lung lavage fluid separately.",
    chart: {
      title: "Mean serum transferrin in respiratory failure", population: "Respiratory failure", participants: 33,
      unit: " mg/dL", decimals: 0, scaleEnd: 350.0, groups: [["COPD", 336.0], ["Acute respiratory distress", 182.0], ["Controls", 307.0]],
    },
  },
  albumin: {
    pmid: "27161531",
    source: "Özdemir et al., Int J Neurosci",
    year: "2017",
    text: "A retrospective study of 58 patients with convulsive status epilepticus and 58 healthy controls reported lower albumin in the acute and subacute periods than in controls.",
    limitation: "The two patient measurements refer to the same cohort. The data cannot show whether low albumin preceded the seizures.",
    chart: {
      title: "Average serum albumin during prolonged seizures", population: "Convulsive status epilepticus", participants: 116,
      unit: " g/dL", decimals: 2, scaleEnd: 4, groups: [["Acute", 3.27], ["Subacute", 3.4], ["Controls", 3.92]],
    },
  },
  "vitamin-d-binding-protein": {
    pmid: "26121448",
    source: "Pop et al., Endocr Pract",
    year: "2015",
    text: "Among 165 healthy women aged 26 to 75, vitamin D-binding protein was higher before menopause than after menopause.",
    limitation: "Researchers compared different women. These concentrations describe the binding protein, not the amount of vitamin D available to tissues.",
    chart: {
      title: "Serum vitamin D-binding protein by menopausal status", population: "Healthy women", participants: 165,
      unit: " mg/dL", decimals: 1, scaleEnd: 50, groups: [["Premenopausal", 45.3], ["Postmenopausal", 41.7]],
    },
  },
  myoglobin: {
    pmid: "15379418",
    source: "Atabek et al., J Pediatr Endocrinol Metab",
    year: "2004",
    text: "At admission, 19 children with diabetic ketoacidosis had higher myoglobin than 19 healthy children (P < 0.001).",
    limitation: "The paper also measured cardiac enzymes. Myoglobin alone cannot establish that an injury originated in heart muscle.",
    chart: {
      title: "Myoglobin at admission for ketoacidosis", population: "Children with diabetic ketoacidosis", participants: 38,
      unit: " μg/dL", decimals: 1, scaleEnd: 90, groups: [["Ketoacidosis", 85.5], ["Controls", 52.5]],
    },
  },
  neuroglobin: {
    pmid: "30799305",
    source: "Ovono Abessolo et al., Ann Biol Clin (Paris)",
    year: "2019",
    text: "A study of 64 patients with bilateral open-angle glaucoma and 64 controls found higher plasma neuroglobin in the glaucoma group.",
    limitation: "The cross-sectional design cannot tell whether neuroglobin changed before or after disease onset.",
    chart: {
      title: "Plasma neuroglobin in open-angle glaucoma", population: "Open-angle glaucoma", participants: 128,
      unit: " ng/mL", decimals: 1, scaleEnd: 5, groups: [["Glaucoma", 4.7], ["Controls", 0.9]],
    },
  },
  catalase: {
    pmid: "15295623",
    source: "Ateş et al., Eye (Lond)",
    year: "2004",
    text: "Red cell catalase activity was lower in 40 cataract patients than in 60 controls (P = 0.008).",
    limitation: "The authors measured enzyme activity in red blood cells. The values cannot describe activity in the lens itself.",
    chart: {
      title: "Red cell catalase activity in cataract patients", population: "Cataract", participants: 100,
      unit: " U/L", decimals: 1, scaleEnd: 18000.0, groups: [["Cataract", 13920.2], ["Controls", 16061.3]],
    },
  },
  sod1: {
    pmid: "8981308",
    source: "Cohen et al., J Neurol Sci",
    year: "1996",
    text: "Researchers reported lower serum copper-zinc superoxide dismutase activity in 15 patients with sporadic amyotrophic lateral sclerosis than in two comparison groups.",
    limitation: "The abstract omits comparison group sizes. Serum activity cannot establish activity in motor neurons or identify a SOD1 mutation.",
    chart: {
      title: "Mean serum copper-zinc SOD activity", population: "Sporadic ALS", participants: null,
      unit: " U/mL", decimals: 2, scaleEnd: 1.6, groups: [["Sporadic ALS", 1.15], ["Other neurological disorders", 1.5], ["Healthy controls", 1.45]],
    },
  },
  "cardiac-troponin-i": {
    pmid: "15379418",
    source: "Atabek et al., J Pediatr Endocrinol Metab",
    year: "2004",
    text: "At admission, cardiac troponin I was higher in 19 children with diabetic ketoacidosis than in 19 healthy children (P < 0.001).",
    limitation: "The chart retains the units printed in this older paper. Assays differ, so these values cannot define a threshold for current tests.",
    chart: {
      title: "Cardiac troponin I at admission for ketoacidosis", population: "Children with diabetic ketoacidosis", participants: 38,
      unit: " ng/dL", decimals: 3, scaleEnd: 0.2, groups: [["Ketoacidosis", 0.193], ["Controls", 0.176]],
    },
  },
  "cardiac-troponin-t": {
    pmid: "34151677",
    source: "Kläppe et al., Amyotroph Lateral Scler Frontotemporal Degener",
    year: "2022",
    text: "A case-control study found higher median plasma cardiac troponin T in 150 patients with ALS than in 28 patients with similar symptoms and 108 healthy controls.",
    limitation: "The comparison comes from a neurological study. It cannot establish the cause of an elevated troponin result in an individual.",
    chart: {
      title: "Median plasma high-sensitivity cardiac troponin T", population: "Neurological assessment", participants: 286,
      unit: " ng/L", decimals: 1, scaleEnd: 18.0, groups: [["ALS", 16.5], ["Conditions resembling ALS", 11.0], ["Healthy controls", 6.0]],
    },
  },
  "ferritin-heavy": {
    ...brainFerritin,
    text: "In substantia nigra tissue, the Parkinson’s disease group had a higher reported heavy-chain ferritin concentration than the incidental Lewy body and control groups.",
    chart: {
      ...brainMeasurement, title: "Heavy-chain ferritin in the substantia nigra", scaleEnd: 600,
      groups: [["Parkinson’s disease", 534.2], ["Incidental Lewy bodies", 336.9], ["Controls", 374.8]],
    },
  },
  "ferritin-light": {
    ...brainFerritin,
    text: "In substantia nigra tissue, the Parkinson’s disease and incidental Lewy body groups both had lower reported light-chain ferritin concentrations than controls.",
    chart: {
      ...brainMeasurement, title: "Light-chain ferritin in the substantia nigra", scaleEnd: 100,
      groups: [["Parkinson’s disease", 52.5], ["Incidental Lewy bodies", 50.6], ["Controls", 97.9]],
    },
  },
  "mitochondrial-ferritin": {
    pmid: "12406866",
    source: "Cazzola et al., Blood",
    year: "2003",
    text: "Mitochondrial ferritin staining appeared in 82–90% of erythroblasts in X-linked sideroblastic anemia and 36–84% in refractory anemia with ring sideroblasts.",
    limitation: "The bars span observed percentages of stained cells across individuals. The groups included 11 controls, 3 X-linked cases and 13 refractory cases with ring sideroblasts. Twelve other participants are omitted.",
    chart: {
      title: "Mitochondrial ferritin staining ranges in erythroblasts", population: "Sideroblastic anemia", participants: 39,
      unit: "%", decimals: 0, scaleEnd: 100,
      groups: [
        ["Healthy controls", 10, undefined, 0],
        ["X-linked sideroblastic anemia", 90, undefined, 82],
        ["Refractory anemia with ring sideroblasts", 84, undefined, 36],
      ],
    },
  },
  "hemoglobin-alpha": {
    pmid: "34951342",
    source: "Abolghasemi et al., Pediatr Hematol Oncol",
    year: "2022",
    text: "Among 101 Iranian patients with hemoglobin H disease and genetic data, 39 had deletional and 62 had nondeletional forms.",
    limitation: "Genetic data were available for 101 of 202 patients. The counts describe this subset and cannot establish population prevalence.",
    chart: {
      title: "Alpha-globin genotypes in hemoglobin H disease", population: "Hemoglobin H disease", participants: 101,
      unit: " people", decimals: 0, scaleEnd: 70, groups: [["Deletional", 39.0], ["Nondeletional", 62.0]],
    },
  },
  "hemoglobin-beta": {
    pmid: "37782073",
    source: "Firan et al., Hemoglobin",
    year: "2023",
    text: "Among 846 patients evaluated for hemoglobin disorders in Texas hospitals, investigators identified a beta-chain variant in 628.",
    limitation: "Testing followed referral for evaluation. The proportion among those tested cannot estimate variant prevalence in the wider population.",
    chart: {
      title: "Beta-globin variants in a hospital series", population: "Hemoglobinopathy evaluation", participants: 846,
      unit: " people", decimals: 0, scaleEnd: 700, groups: [["Variant detected", 628.0], ["No variant detected", 218.0]],
    },
  },
  sod2: {
    pmid: "28649515",
    source: "Kaczor et al., Mol Genet Metab Rep",
    year: "2017",
    text: "A muscle study in 12 patients with McArdle disease and 12 controls found higher mitochondrial superoxide dismutase content and activity in patients.",
    limitation: "The chart shows mean protein content in arbitrary units (AU). The authors measured enzyme activity separately.",
    chart: {
      title: "Skeletal muscle SOD2 in McArdle disease", population: "McArdle disease", participants: 24,
      unit: " AU", decimals: 2, scaleEnd: 1.2, groups: [["McArdle disease", 1.07], ["Controls", 0.7]],
      table: { label: "Table 2 · Muscle protein content", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5470535/#t0010" },
    },
  },
  sod3: {
    pmid: "12663605",
    source: "Kimura et al., Diabetes Care",
    year: "2003",
    text: "Among participants with the common extracellular SOD phenotype, those with type 2 diabetes had higher serum concentrations than controls (P < 0.01).",
    limitation: "The study enrolled 222 patients and 75 controls. The chart covers only the common phenotype, whose separate group sizes are absent from the abstract.",
    chart: {
      title: "Mean serum extracellular SOD in type 2 diabetes", population: "Type 2 diabetes", participants: 297,
      unit: " ng/mL", decimals: 1, scaleEnd: 100, groups: [["Type 2 diabetes", 99.3], ["Controls", 68.4]],
    },
  },
};

export const additionalStudies: Readonly<Record<string, Study>> = {
  "ferritin-heavy": {
    pmid: "25599955",
    source: "Ruscitti et al., Autoimmun Rev",
    year: "2015",
    text: "In 21 patients with adult-onset Still disease and macrophage activation syndrome, investigators reported increased heavy-chain ferritin expression in marrow and liver tissue. Nine underwent liver biopsy.",
    limitation: "Tissue staining and serum ferritin measure different things. The abstract gives no numerical expression values for the groups.",
  },
  "ferritin-light": {
    pmid: "25599955",
    source: "Ruscitti et al., Autoimmun Rev",
    year: "2015",
    text: "Researchers examining bone marrow from 21 patients with adult-onset Still disease and macrophage activation syndrome reported an imbalance between heavy and light ferritin chains.",
    limitation: "The abstract gives no separate numerical estimate for the light chain. Total serum ferritin cannot supply that value.",
  },
  "relaxin-1": {
    pmid: "38739617",
    source: "Rais et al., J Proteome Res",
    year: "2024",
    text: "Researchers could not detect endogenous prorelaxin-1 or mature relaxin-1 in the human serum or seminal plasma samples they tested using targeted mass spectrometry.",
    limitation: "A result below assay detection does not establish absence. The maternal serum concentrations in the paper refer to relaxin-2.",
  },
  fgf1: {
    pmid: "33715934",
    source: "Aydin Köker et al., Arch Pediatr",
    year: "2021",
    text: "Researchers measured serum FGF1 in 46 children with infantile hemangioma and 45 controls. The observed difference was not statistically significant.",
    limitation: "The abstract gives no group estimates for FGF1. The numerical results for VEGF-A and IGF-2 concern different proteins.",
  },
  "nt-4": {
    pmid: "25076171",
    source: "Barbosa et al., Braz J Psychiatry",
    year: "2014",
    text: "Researchers found lower plasma NT-4/5 during mania in 22 people with bipolar I disorder compared with 25 controls. The study also included 18 people in remission.",
    limitation: "The abstract gives no group concentrations. These plasma results may not generalize to serum.",
  },
};

export function humanClaim(study: Study): Claim {
  const { pmid, source, year, text, limitation } = study;
  const url = `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;
  return {
    id: `pmid-${pmid}`, tier: "clinical", text, limitation, date: year,
    source: `${source}. PMID ${pmid}.`, url, checkedOn: "2026-12-16",
    scope: study.chart?.table?.label ?? "Study abstract",
    locator: study.chart?.table ? { label: study.chart.table.label, url: study.chart.table.href } : { label: "Study abstract", url: url + "#abstract" },
  };
}
