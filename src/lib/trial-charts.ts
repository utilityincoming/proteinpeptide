import type { Claim } from "./compound";

export type TrialChart = {
  trial: string;
  title: string;
  caption: string;
  study: {
    participants: number;
    population: string;
    design: string;
    endpoint: string;
    chartLimit: string;
    registryId?: string;
  };
  control?: string;
  unit: " events" | " L/week" | "%" | " pp" | " months";
  decimals: number;
  scaleEnd: number;
  groups: readonly (readonly [label: string, value: number, role?: "comparator"])[];
};

// Group estimates from each abstract, with each comparator after its intervention.
// For mixed signs the chart uses the absolute scale limit on both sides of zero.
const charts = {
  lanreotide: {
    claim: "pmid-25014687", pmid: "25014687", trial: "CLARINET",
    study: {
      participants: 204,
      population: "People with advanced, nonfunctioning grade 1 or 2 neuroendocrine tumors with somatostatin receptors.",
      design: "The double-blind trial randomly assigned 101 people to lanreotide and 103 to placebo for 96 weeks.",
      endpoint: "Researchers measured time to tumor progression or death. The bars show the estimated percentage alive without progression at 24 months.",
      chartLimit: "Most participants (96%) had stable disease before the trial. Overall survival did not differ significantly between groups.",
    },
    title: "Progression-free survival at 24 months",
    caption: "Estimated percentage alive without tumor progression at 24 months.",
    unit: "%", decimals: 1,
    scaleEnd: 100,
    groups: [["Lanreotide", 65.1], ["Placebo", 33.0, "comparator"]],
  },
  palifermin: {
    claim: "pmid-15602019", pmid: "15602019", trial: "Transplant trial",
    study: {
      participants: 212,
      population: "People with blood cancers who received total-body irradiation and high-dose chemotherapy before a transplant of their own stem cells.",
      design: "The double-blind trial compared 106 people who received palifermin with 106 who received placebo.",
      endpoint: "Researchers checked daily for severe inflammation and sores in the mouth (WHO grade 3 or 4 oral mucositis) for 28 days after transplantation.",
      chartLimit: "The bars show how many people developed severe mucositis. They do not show how long symptoms lasted.",
    },
    title: "Severe oral mucositis after transplant",
    caption: "Participants who developed grade 3 or 4 oral mucositis within 28 days of transplant.",
    unit: "%", decimals: 0,
    scaleEnd: 100,
    groups: [["Palifermin", 63], ["Placebo", 98, "comparator"]],
  },
  pegfilgrastim: {
    claim: "pmid-15718314", pmid: "15718314", trial: "Docetaxel trial",
    study: {
      participants: 928,
      population: "People receiving docetaxel chemotherapy for breast cancer.",
      design: "Researchers randomly assigned participants to pegfilgrastim (463 people) or placebo (465 people).",
      endpoint: "The trial counted participants who developed a fever of at least 38.2 °C with a neutrophil count below 500 per microliter on the same day or the next day.",
      chartLimit: "After an episode, participants received pegfilgrastim in later cycles. The chart cannot show the risk of repeat episodes on placebo.",
    },
    title: "Febrile neutropenia during chemotherapy",
    caption: "Participants who developed febrile neutropenia during docetaxel chemotherapy.",
    unit: "%", decimals: 0,
    scaleEnd: 100,
    groups: [["Pegfilgrastim", 1], ["Placebo", 17, "comparator"]],
  },
  octreotide: {
    claim: "pmid-19704057", pmid: "19704057", trial: "PROMID",
    study: {
      participants: 85,
      population: "People with well-differentiated metastatic midgut neuroendocrine tumors who had received no prior treatment.",
      design: "The double-blind trial randomly assigned participants to long-acting octreotide or placebo.",
      endpoint: "Time until the tumor progressed. The bars show the median for each group.",
      chartLimit: "The planned interim analysis included 67 cases of progression. The medians cannot predict when an individual tumor will progress.",
    },
    title: "Time to tumor progression",
    caption: "Median time to tumor progression in the PROMID interim analysis.",
    unit: " months", decimals: 1,
    scaleEnd: 16,
    groups: [["Long-acting octreotide", 14.3], ["Placebo", 6, "comparator"]],
  },
  pasireotide: {
    claim: "pmid-24423324", pmid: "24423324", trial: "Acromegaly trial",
    study: {
      participants: 358,
      population: "People with acromegaly who had received no prior medical therapy. Some had undergone pituitary surgery.",
      design: "The double-blind trial randomly assigned 176 participants to long-acting pasireotide and 182 to long-acting octreotide.",
      endpoint: "At month 12, participants needed both normal IGF-1 and growth hormone below 2.5 μg/L to meet the study definition of control.",
      chartLimit: "The study counted IGF-1 below the normal range separately. Including those results would change both percentages.",
    },
    title: "Biochemical control at 12 months",
    caption: "Patients who met both criteria at month 12, with normal IGF-1 and growth hormone below 2.5 μg/L.",
    unit: "%", decimals: 1,
    scaleEnd: 40,
    groups: [["Long-acting pasireotide", 31.3], ["Long-acting octreotide", 19.2, "comparator"]],
  },
  filgrastim: {
    claim: "pmid-1711156", pmid: "1711156", trial: "G-CSF trial",
    study: {
      participants: 211,
      population: "Patients with small-cell lung cancer receiving up to six cycles of chemotherapy.",
      design: "The double-blind trial randomly assigned 211 patients to G-CSF or placebo. The efficacy analysis included 199 patients and the safety analysis included 207.",
      endpoint: "At least one episode of fever with neutropenia during chemotherapy.",
      chartLimit: "The percentages count each affected patient once. They do not show how many episodes occurred or how long they lasted.",
    },
    title: "Fever with neutropenia",
    caption: "Patients with at least one episode during chemotherapy for small-cell lung cancer.",
    unit: "%", decimals: 0,
    scaleEnd: 100,
    groups: [["Recombinant methionyl G-CSF", 40], ["Placebo", 77, "comparator"]],
  },
  "insulin-degludec": {
    claim: "pmid-28605603", pmid: "28605603", trial: "DEVOTE",
    study: {
      participants: 7637,
      population: "People with type 2 diabetes. Most had cardiovascular disease, chronic kidney disease or both.",
      design: "The double-blind trial randomly assigned 3,818 participants to degludec and 3,819 to glargine U100.",
      endpoint: "Time to the first confirmed event among cardiovascular death, nonfatal heart attack and nonfatal stroke.",
      chartLimit: "The bars show the share of people who had an event. The trial analysis also accounted for how long it took to occur.",
    },
    title: "Cardiovascular events in DEVOTE",
    caption: "Participants with cardiovascular death, nonfatal heart attack or nonfatal stroke during the trial. Only the first event counted.",
    unit: "%", decimals: 1,
    scaleEnd: 10,
    groups: [["Insulin degludec", 8.5], ["Insulin glargine U100", 9.3, "comparator"]],
  },
  "insulin-detemir": {
    claim: "pmid-18204830", pmid: "18204830", trial: "52-week trial",
    study: {
      participants: 582,
      population: "Adults with type 2 diabetes taking oral glucose-lowering medicines who had never used insulin.",
      design: "The trial randomly assigned participants in equal proportions to detemir or glargine. Both participants and investigators knew the assignment.",
      endpoint: "Mean HbA1c at 52 weeks. The trial compared final levels after adding insulin to oral treatment.",
      chartLimit: "The group averages do not show how many people reached an HbA1c target without hypoglycemia.",
    },
    title: "HbA1c at 52 weeks",
    caption: "Mean HbA1c at the end of the trial in people starting insulin alongside other glucose-lowering medicines.",
    unit: "%", decimals: 1,
    scaleEnd: 8,
    groups: [["Insulin detemir", 7.2], ["Insulin glargine", 7.1, "comparator"]],
  },
  "insulin-glulisine": {
    claim: "pmid-27222510", pmid: "27222510", trial: "GetGoal Duo-2",
    study: {
      participants: 894,
      population: "People with type 2 diabetes whose HbA1c remained between 7% and 9% after 12 weeks of insulin glargine adjustment.",
      design: "The open-label trial randomly assigned 298 participants to each of three groups. All continued glargine, with or without metformin.",
      endpoint: "The chart shows mean HbA1c at 26 weeks. The trial assessed the change in HbA1c from randomization.",
      chartLimit: "The final HbA1c levels leave out differences in body weight and symptomatic hypoglycemia.",
      registryId: "NCT01768559",
    },
    title: "HbA1c at 26 weeks",
    caption: "Mean HbA1c 26 weeks after randomization. Each group continued insulin glargine alongside the treatment shown.",
    unit: "%", decimals: 1,
    scaleEnd: 8,
    groups: [["Lixisenatide", 7.2], ["Insulin glulisine (once daily)", 7.2, "comparator"], ["Insulin glulisine (three times daily)", 7.0, "comparator"]],
  },
  dulaglutide: {
    claim: "pmid-31189511", pmid: "31189511", trial: "REWIND",
    study: {
      participants: 9901,
      population: "People aged 50 or older with type 2 diabetes and either a previous cardiovascular event or cardiovascular risk factors.",
      design: "The double-blind trial randomly assigned 4,949 participants to dulaglutide and 4,952 to placebo.",
      endpoint: "First nonfatal heart attack, nonfatal stroke or cardiovascular death over a median follow-up of 5.4 years.",
      chartLimit: "The percentages cover the full follow-up period. They cannot be read as annual event rates.",
    },
    title: "Cardiovascular events in REWIND",
    caption: "Participants with a first composite event over a median of 5.4 years. The trial counted deaths of unknown cause as cardiovascular deaths.",
    unit: "%", decimals: 1,
    scaleEnd: 16,
    groups: [["Dulaglutide", 12.0], ["Placebo", 13.4, "comparator"]],
  },
  exenatide: {
    claim: "pmid-28910237", pmid: "28910237", trial: "EXSCEL",
    study: {
      participants: 14752,
      population: "People with type 2 diabetes, including those with and without prior cardiovascular disease.",
      design: "The trial randomly assigned 7,356 participants to extended-release exenatide and 7,396 to placebo alongside usual care.",
      endpoint: "First occurrence of cardiovascular death, nonfatal heart attack or nonfatal stroke over a median follow-up of 3.2 years.",
      chartLimit: "Only the first qualifying event counted. The bars omit repeat events in the same person.",
    },
    title: "Cardiovascular events in EXSCEL",
    caption: "Participants with cardiovascular death, nonfatal heart attack or nonfatal stroke over a median of 3.2 years. Only the first event counted.",
    unit: "%", decimals: 1,
    scaleEnd: 16,
    groups: [["Extended-release exenatide", 11.4], ["Placebo", 12.2, "comparator"]],
  },
  lixisenatide: {
    claim: "pmid-26630143", pmid: "26630143", trial: "ELIXA",
    study: {
      participants: 6068,
      population: "People with type 2 diabetes who had a heart attack or a hospital stay for unstable angina in the previous 180 days.",
      design: "Participants continued usual care and received either lixisenatide or placebo by random assignment.",
      endpoint: "Cardiovascular death, heart attack, stroke or hospitalization for unstable angina over a median follow-up of 25 months.",
      chartLimit: "Including hospitalization for unstable angina makes direct comparisons with trials using only the other three outcomes unreliable.",
    },
    title: "Cardiovascular events in ELIXA",
    caption: "Participants with cardiovascular death, heart attack, stroke or hospitalization for unstable angina over a median of 25 months.",
    unit: "%", decimals: 1,
    scaleEnd: 16,
    groups: [["Lixisenatide", 13.4], ["Placebo", 13.2, "comparator"]],
  },
  semaglutide: {
    claim: "semaglutide-step1", pmid: "33567185", trial: "STEP 1",
    study: {
      participants: 1961,
      population: "Adults without diabetes who had a BMI of at least 30, or at least 27 with a weight-related health condition.",
      design: "The double-blind trial randomly assigned participants to semaglutide or placebo in a 2-to-1 ratio. Both groups received lifestyle support.",
      endpoint: "Mean percentage change in body weight from baseline to week 68. The analysis counted outcomes even if participants stopped treatment or needed a rescue intervention.",
      chartLimit: "The average does not show how many participants lost at least 5% of their weight. The study assessed that outcome separately.",
    },
    title: "Weight change at 68 weeks",
    caption: "Mean body weight change from baseline",
    unit: "%", decimals: 1,
    scaleEnd: -16,
    groups: [["Semaglutide", -14.9], ["Placebo", -2.4, "comparator"]],
  },
  tirzepatide: {
    claim: "pmid-34170647", pmid: "34170647", trial: "SURPASS-2",
    study: {
      participants: 1879,
      population: "Adults with type 2 diabetes. The average starting HbA1c was 8.28%.",
      design: "The open-label trial randomly assigned participants in equal proportions to three tirzepatide groups and one semaglutide group.",
      endpoint: "Mean change in HbA1c from baseline to week 40, expressed in percentage points.",
      chartLimit: "The bars show the change within each group. The trial separately estimated differences between groups and their confidence intervals.",
    },
    title: "HbA1c change at 40 weeks",
    caption: "Estimated mean change from baseline in percentage points (pp)",
    unit: " pp", decimals: 2,
    scaleEnd: -3,
    groups: [["Tirzepatide 5 mg", -2.01], ["Tirzepatide 10 mg", -2.24],
      ["Tirzepatide 15 mg", -2.30], ["Semaglutide 1 mg", -1.86, "comparator"]],
  },
  liraglutide: {
    claim: "pmid-27295427", pmid: "27295427", trial: "LEADER",
    study: {
      participants: 9340,
      population: "People with type 2 diabetes and high cardiovascular risk.",
      design: "The double-blind trial randomly assigned 4,668 participants to liraglutide and 4,672 to placebo alongside standard care.",
      endpoint: "Time to the first event among cardiovascular death, nonfatal heart attack and nonfatal stroke. Median follow-up was 3.8 years.",
      chartLimit: "The percentages show how many people had an event during follow-up. They do not show the timing of those events.",
    },
    title: "Cardiovascular events in LEADER",
    caption: "Participants with a first composite event over a median of 3.8 years",
    unit: "%", decimals: 1,
    scaleEnd: 16,
    groups: [["Liraglutide", 13.0], ["Placebo", 14.9, "comparator"]],
  },

  "surmount-5": {
    claim: "pmid-40353578", pmid: "40353578", trial: "SURMOUNT-5",
    study: {
      participants: 751, registryId: "NCT05822830",
      population: "Adults with obesity without type 2 diabetes.",
      design: "Researchers randomly assigned participants to tirzepatide or semaglutide in an open-label trial.",
      endpoint: "Percentage change in body weight from baseline to week 72.",
      chartLimit: "The estimates describe group averages at 72 weeks. Individual responses varied.",
    },
    title: "Weight change at 72 weeks",
    caption: "Estimated mean change in body weight from baseline at week 72",
    unit: "%", decimals: 1, scaleEnd: -24,
    groups: [["Tirzepatide", -20.2], ["Semaglutide", -13.7, "comparator"]],
  },
  "award-6": {
    claim: "pmid-25018121", pmid: "25018121", trial: "AWARD-6",
    study: {
      participants: 599,
      population: "Adults with type 2 diabetes taking metformin.",
      design: "The open-label trial randomly assigned participants to dulaglutide or liraglutide.",
      endpoint: "Change in HbA1c from baseline to week 26.",
      chartLimit: "The trial tested noninferiority. The group means alone cannot establish superiority.",
    },
    title: "HbA1c change at 26 weeks",
    caption: "Estimated mean HbA1c change at week 26 in percentage points (pp)",
    unit: " pp", decimals: 2, scaleEnd: -2,
    groups: [["Dulaglutide", -1.42], ["Liraglutide", -1.36, "comparator"]],
  },
  "getgoal-x": {
    claim: "pmid-23698396", pmid: "23698396", trial: "GetGoal-X",
    study: {
      participants: 634,
      population: "Adults with type 2 diabetes taking metformin.",
      design: "The open-label trial randomly assigned 318 people to lixisenatide and 316 to exenatide.",
      endpoint: "Change in HbA1c from baseline to week 24.",
      chartLimit: "This glucose control endpoint cannot establish which treatment prevents more cardiovascular events.",
    },
    title: "HbA1c change at 24 weeks",
    caption: "Estimated mean HbA1c change at week 24 in percentage points (pp)",
    unit: " pp", decimals: 2, scaleEnd: -2,
    groups: [["Lixisenatide", -0.79], ["Exenatide", -0.96, "comparator"]],
  },
  "insulin-lispro": {
    claim: "pmid-25011946", pmid: "25011946", trial: "4B",
    study: {
      participants: 627, registryId: "NCT00960661",
      population: "People with type 2 diabetes whose blood glucose remained above target after 12 weeks of insulin glargine adjustment.",
      design: "This open-label trial randomly assigned participants to add exenatide or mealtime insulin lispro. Both groups continued insulin glargine and metformin.",
      endpoint: "Mean change in HbA1c from randomization to week 30. Researchers tested whether exenatide met a prespecified noninferiority margin against insulin lispro.",
      chartLimit: "Similar HbA1c changes can accompany different outcomes. Average weight fell with exenatide and rose with lispro. Participants reported more gastrointestinal side effects with exenatide.",
    },
    title: "HbA1c change at 30 weeks",
    caption: "Mean change in HbA1c in percentage points (pp) after adding exenatide or insulin lispro.",
    unit: " pp", decimals: 2, scaleEnd: -1.5,
    groups: [["Exenatide", -1.13], ["Insulin lispro", -1.10, "comparator"]],
  },
  "insulin-aspart": {
    claim: "pmid-24443830", pmid: "24443830", trial: "BEGIN VICTOZA ADD-ON",
    study: {
      participants: 177,
      population: "People with type 2 diabetes whose HbA1c remained at least 7% after 104 weeks on insulin degludec and metformin.",
      design: "Researchers randomly assigned 88 people to add liraglutide and 89 to add insulin aspart with the largest meal. Both groups continued insulin degludec and metformin.",
      endpoint: "Mean change in HbA1c during the 26 weeks after randomization.",
      chartLimit: "The chart excludes 236 people whose HbA1c was already below 7%. They continued their previous treatment in a separate observational group.",
    },
    title: "HbA1c change at 26 weeks",
    caption: "Mean change in HbA1c in percentage points (pp) among the 177 randomized participants.",
    unit: " pp", decimals: 2, scaleEnd: -1,
    groups: [["Liraglutide", -0.74], ["Insulin aspart", -0.39, "comparator"]],
  },
  etelcalcetide: {
    claim: "pmid-28097355", pmid: "28097355", trial: "Etelcalcetide trials A and B",
    study: {
      participants: 1023,
      population: "People receiving hemodialysis who had moderate to severe secondary hyperparathyroidism.",
      design: "Two phase 3 trials randomly assigned participants to etelcalcetide or placebo for 26 weeks. Trial A enrolled 508 people and trial B enrolled 515.",
      endpoint: "The primary endpoint was a drop of more than 30% from baseline in mean parathyroid hormone (PTH) during weeks 20–27.",
      chartLimit: "Each trial had its own placebo group. The bars show the percentage of participants who reached the threshold. They do not measure the size of the average PTH decrease.",
    },
    title: "Parathyroid hormone response in two trials",
    caption: "Participants whose mean PTH fell by more than 30% from baseline during weeks 20–27.",
    unit: "%", decimals: 1, scaleEnd: 100,
    groups: [["Trial A · Etelcalcetide", 74.0], ["Trial A · Placebo", 8.3, "comparator"],
      ["Trial B · Etelcalcetide", 75.3], ["Trial B · Placebo", 9.6, "comparator"]],
  },
  egf: {
    claim: "pmid-29902542", pmid: "29902542", trial: "EGF foot ulcer trial",
    study: {
      participants: 167,
      population: "Adults with chronic diabetic foot ulcers at six medical centers.",
      design: "The double-blind phase 3 trial randomly assigned 82 adults to topical recombinant human EGF spray and 85 to saline spray. Both groups received routine wound care.",
      endpoint: "Percentage of participants whose foot ulcer healed completely during up to 12 weeks of treatment.",
      chartLimit: "The percentages describe complete healing. The researchers separately measured the time it took for an ulcer to shrink by half.",
    },
    title: "Complete foot ulcer healing within 12 weeks",
    caption: "Participants whose ulcers healed completely with routine wound care and the assigned spray.",
    unit: "%", decimals: 1, scaleEnd: 100,
    groups: [["Topical EGF spray", 73.2], ["Saline placebo spray", 50.6, "comparator"]],
  },
  epo: {
    claim: "pmid-17108343", pmid: "17108343", trial: "CHOIR",
    control: "Hemoglobin targets",
    study: {
      participants: 1432, registryId: "NCT00211120",
      population: "People with chronic kidney disease and anemia.",
      design: "This open-label trial randomly assigned 715 participants to the higher hemoglobin target and 717 to the lower target. Both groups received epoetin alfa.",
      endpoint: "The primary outcome combined death, heart attack, stroke and hospitalization for heart failure without renal replacement therapy.",
      chartLimit: "The bars show event counts. The reported hazard ratio also accounts for the time until an event occurred. The combined outcome cannot show how each component differed.",
    },
    title: "Deaths and cardiovascular events in CHOIR",
    caption: "Primary outcome events by hemoglobin target over a median study duration of 16 months.",
    unit: " events", decimals: 0, scaleEnd: 150,
    groups: [["Higher target (13.5 g/dL)", 125], ["Lower target (11.3 g/dL)", 97, "comparator"]],
  },
  "thymosin-alpha-1": {
    claim: "pmid-39814420", pmid: "39814420", trial: "TESTS",
    study: {
      participants: 1106, registryId: "NCT02867267",
      population: "Adults aged 18 to 85 with sepsis at 22 centers in China.",
      design: "The double-blind phase 3 trial randomly assigned 1,106 adults to thymosin alpha-1 or placebo. The analysis included 1,089 participants who received at least one dose.",
      endpoint: "Death from any cause within 28 days of randomization. There were 127 deaths among 542 participants receiving thymosin alpha-1 and 132 among 547 receiving placebo.",
      chartLimit: "The confidence interval for the corrected hazard ratio includes 1. The data remain compatible with both lower and higher mortality.",
    },
    title: "28-day mortality in adults with sepsis",
    caption: "Deaths from any cause by day 28. The trial found no clear survival benefit.",
    unit: "%", decimals: 1, scaleEnd: 30,
    groups: [["Thymosin alpha-1", 23.4], ["Placebo", 24.1, "comparator"]],
  },
  becaplermin: {
    claim: "pmid-9589248", pmid: "9589248", trial: "Diabetic ulcer trial",
    study: {
      participants: 382,
      population: "People with diabetes and neuropathic lower limb ulcers lasting at least eight weeks.",
      design: "The double-blind phase 3 trial randomly assigned participants to two strengths of becaplermin gel or placebo gel. All groups received standardized wound care.",
      endpoint: "Percentage of participants whose ulcer closed completely within 20 weeks.",
      chartLimit: "The abstract reports closure rates for the higher strength and placebo. The chart omits the lower strength.",
    },
    title: "Complete wound closure within 20 weeks",
    caption: "Participants whose ulcer closed completely during treatment.",
    unit: "%", decimals: 0, scaleEnd: 60,
    groups: [["Becaplermin gel (higher strength)", 50], ["Placebo gel", 35, "comparator"]],
  },
  calcitonin: {
    claim: "pmid-10996576", pmid: "10996576", trial: "PROOF",
    study: {
      participants: 1255,
      population: "Postmenopausal women with established osteoporosis.",
      design: "The double-blind trial randomly assigned women to three nasal salmon calcitonin groups or placebo. All groups received calcium and vitamin D.",
      endpoint: "Spine X-rays identified new vertebral fractures. The primary comparison involved the middle dose and placebo.",
      chartLimit: "Only 511 women completed five years. The other two doses showed no statistically significant difference from placebo.",
    },
    title: "New vertebral fractures during follow-up",
    caption: "Percentages calculated from the reported counts in the primary comparison (51 of 287 and 70 of 270).",
    unit: "%", decimals: 1, scaleEnd: 30,
    groups: [["Nasal salmon calcitonin (middle dose)", 17.8], ["Placebo", 25.9, "comparator"]],
  },
  teriparatide: {
    claim: "pmid-11346808", pmid: "11346808", trial: "Fracture prevention trial",
    study: {
      participants: 1637,
      population: "Postmenopausal women with prior vertebral fractures.",
      design: "Researchers randomly assigned women to two groups receiving parathyroid hormone (1–34) or to placebo.",
      endpoint: "Researchers compared spine X-rays at enrollment and study end to identify new vertebral fractures.",
      chartLimit: "The two active groups had similar fracture outcomes. Side effects were more common in the higher dose group.",
    },
    title: "New vertebral fractures during follow-up",
    caption: "Women with a new vertebral fracture over a median observation period of 21 months.",
    unit: "%", decimals: 0, scaleEnd: 20,
    groups: [["Teriparatide (lower dose)", 5], ["Teriparatide (higher dose)", 4], ["Placebo", 14, "comparator"]],
  },
  teduglutide: {
    claim: "pmid-22982184", pmid: "22982184", trial: "STEPS",
    study: {
      participants: 86, registryId: "NCT00798967",
      population: "People with short bowel syndrome and intestinal failure who needed intravenous fluid or nutrition support.",
      design: "The trial compared 43 participants receiving teduglutide with 43 receiving placebo over 24 weeks.",
      endpoint: "The chart shows mean volume change. The primary response criterion required a reduction of more than 20% in weekly parenteral support volume at both weeks 20 and 24.",
      chartLimit: "Participants could meet the response threshold while still needing intravenous support.",
    },
    title: "Reduced need for parenteral support",
    caption: "Mean reduction in weekly parenteral support volume from baseline to week 24 in liters per week.",
    unit: " L/week", decimals: 1, scaleEnd: 6,
    groups: [["Teduglutide", 4.4], ["Placebo", 2.3, "comparator"]],
  },
  plecanatide: {
    claim: "pmid-28169285", pmid: "28169285", trial: "Plecanatide phase 3",
    study: {
      participants: 1394, registryId: "NCT01982240",
      population: "People with chronic idiopathic constipation.",
      design: "The double-blind trial randomly assigned participants to two plecanatide groups or placebo. Participants kept electronic diaries.",
      endpoint: "The primary endpoint measured how many participants met the trial’s sustained response criterion for complete spontaneous bowel movements.",
      chartLimit: "The trial tracked symptoms during 12 weeks of treatment. The chart cannot show whether the response persisted after treatment ended.",
    },
    title: "Sustained bowel response over 12 weeks",
    caption: "Percentage meeting the trial’s durable response criterion.",
    unit: "%", decimals: 1, scaleEnd: 30,
    groups: [["Plecanatide (lower dose)", 21], ["Plecanatide (higher dose)", 19.5], ["Placebo", 10.2, "comparator"]],
  },
  cagrilintide: {
    claim: "pmid-34798060", pmid: "34798060", trial: "Cagrilintide phase 2",
    control: "Active and placebo controls",
    study: {
      participants: 706, registryId: "NCT03856047",
      population: "Adults without diabetes who had obesity or had overweight with high blood pressure or abnormal blood lipid levels.",
      design: "Researchers randomly assigned participants to five cagrilintide groups, liraglutide or matching placebo. The study followed 26 weeks of treatment with six weeks off treatment.",
      endpoint: "Mean percentage change in body weight from baseline to week 26, assuming participants followed their assigned treatment.",
      chartLimit: "The abstract gives the range across all five cagrilintide groups and singles out the highest dose for comparison with liraglutide. The chart shows that comparison and pooled placebo.",
    },
    title: "Weight change at 26 weeks",
    caption: "Estimated mean change assuming adherence. The chart shows one of five cagrilintide groups.",
    unit: "%", decimals: 1, scaleEnd: -12,
    groups: [["Cagrilintide 4.5 mg", -10.8], ["Liraglutide 3 mg", -9, "comparator"], ["Pooled placebo", -3, "comparator"]],
  },
  survodutide: {
    claim: "pmid-38330987", pmid: "38330987", trial: "Survodutide phase 2",
    study: {
      participants: 387, registryId: "NCT04667377",
      population: "Adults aged 18 to 75 without diabetes and with a body mass index of at least 27 kg/m².",
      design: "The double-blind trial randomly assigned participants to four survodutide groups or placebo. Of 387 enrolled participants, 386 started treatment.",
      endpoint: "The primary analysis compared mean percentage change in body weight from baseline to week 46 by the group assigned at randomization.",
      chartLimit: "The analysis included participants who started treatment and had data for at least one efficacy endpoint. Some participants received a different dose during maintenance.",
    },
    title: "Weight change at 46 weeks",
    caption: "Mean change by assigned group. Of 386 participants who started treatment, 233 completed 46 weeks.",
    unit: "%", decimals: 1, scaleEnd: -16,
    groups: [["Survodutide 0.6 mg", -6.2], ["Survodutide 2.4 mg", -12.5], ["Survodutide 3.6 mg", -13.2],
      ["Survodutide 4.8 mg", -14.9], ["Placebo", -2.8, "comparator"]],
  },
  mazdutide: {
    claim: "pmid-38092790", pmid: "38092790", trial: "Mazdutide phase 2",
    study: {
      participants: 248, registryId: "NCT04904913",
      population: "Adults in China with obesity or with overweight and excessive appetite or a weight-related condition.",
      design: "In this double-blind trial at 20 hospitals, researchers randomly assigned participants to three mazdutide groups or matching placebo.",
      endpoint: "The primary endpoint measured percentage change in body weight from baseline to week 24.",
      chartLimit: "This interim analysis covers the first part of a two-part trial. It excludes the separate higher-dose group and cannot show whether the changes lasted beyond week 24.",
    },
    title: "Weight change at 24 weeks",
    caption: "Mean change from baseline. The placebo group gained weight on average.",
    unit: "%", decimals: 1, scaleEnd: 12,
    groups: [["Mazdutide 3 mg", -6.7], ["Mazdutide 4.5 mg", -10.4], ["Mazdutide 6 mg", -11.3], ["Placebo", 1, "comparator"]],
  },
  retatrutide: {
    claim: "pmid-37366315", pmid: "37366315", trial: "Retatrutide phase 2",
    study: {
      participants: 338, registryId: "NCT04881760",
      population: "Adults with obesity or with overweight and at least one weight-related condition.",
      design: "The double-blind trial randomly assigned adults to six retatrutide groups or placebo for 48 weeks.",
      endpoint: "The primary endpoint measured percentage change in body weight from baseline to week 24. The researchers also measured change at week 48.",
      chartLimit: "The two middle estimates each combine groups with different starting doses. Researchers reported more gastrointestinal side effects at higher doses.",
    },
    title: "Weight change at 24 weeks",
    caption: "Estimated mean change in body weight at the primary endpoint, halfway through the 48-week trial.",
    unit: "%", decimals: 1, scaleEnd: -20,
    groups: [["Retatrutide 1 mg", -7.2], ["Retatrutide 4 mg (combined)", -12.9], ["Retatrutide 8 mg (combined)", -17.3],
      ["Retatrutide 12 mg", -17.5], ["Placebo", -1.6, "comparator"]],
  },
  goserelin: {
    claim: "pmid-25738668", pmid: "25738668", trial: "POEMS/S0230",
    study: {
      participants: 257, registryId: "NCT00068601",
      population: "Premenopausal women with operable hormone receptor-negative breast cancer.",
      design: "Researchers randomly assigned 257 women to chemotherapy with or without goserelin. Of 218 eligible women, 135 had complete primary endpoint data.",
      endpoint: "At two years, ovarian failure required six months without periods and a follicle-stimulating hormone level in the postmenopausal range.",
      chartLimit: "Missing follow-up data limit interpretation. The percentages describe only women with complete endpoint data.",
    },
    control: "Chemotherapy alone",
    title: "Ovarian failure at two years",
    caption: "Rates among the 135 women with complete primary endpoint data.",
    unit: "%", decimals: 0, scaleEnd: 30,
    groups: [["Goserelin plus chemotherapy", 8], ["Chemotherapy alone", 22, "comparator"]],
  },
  darbepoetin: {
    claim: "pmid-19880844", pmid: "19880844", trial: "TREAT",
    study: {
      participants: 4038, registryId: "NCT00093015",
      population: "People with diabetes, chronic kidney disease and anemia who were off dialysis.",
      design: "Researchers randomly assigned 2,012 people to darbepoetin alfa and 2,026 to placebo. The placebo group could receive rescue darbepoetin alfa for severe anemia.",
      endpoint: "The chart shows fatal or nonfatal stroke. Neither of the two primary composite outcomes differed significantly between groups.",
      chartLimit: "These percentages use raw event counts. The published hazard ratio of 1.92 (95% confidence interval 1.38 to 2.68) also accounts for time to stroke.",
    },
    title: "Fatal or nonfatal stroke during follow-up",
    caption: "Participants with a stroke, calculated from the reported counts (101 of 2,012 and 53 of 2,026).",
    unit: "%", decimals: 1, scaleEnd: 6,
    groups: [["Darbepoetin alfa", 5.0], ["Placebo", 2.6, "comparator"]],
  },
} satisfies Record<string, TrialChart & { pmid: string; claim: string }>;

// A shared publication may also describe biomarkers and background treatments.
// Only attach charts to records for the interventions compared in the trial.
function study(key: keyof typeof charts, slug: string, population: string, duration: string, ...arms: string[]) {
  const chart: TrialChart & { pmid: string; claim: string } = charts[key];
  const comparator = chart.control ?? (arms.length > 1 ? "Head-to-head" : "Placebo-controlled");
  return { ...chart, primary: key, slug, path: `/trials/${slug}`, population, duration, comparator, arms };
}

const diabetes = "Type 2 diabetes";
const oncology = "Cancer";
export const trials = [
  study("insulin-lispro", "4b", diabetes, "30 weeks", "exenatide", "insulin-lispro"),
  study("insulin-aspart", "begin-victoza-add-on", diabetes, "26 weeks", "liraglutide", "insulin-aspart"),
  study("etelcalcetide", "etelcalcetide", "Hemodialysis with secondary hyperparathyroidism", "26 weeks", "etelcalcetide"),
  study("egf", "egf-foot-ulcer", "Diabetic ulcers", "Up to 12 weeks", "egf"),
  study("epo", "choir", "Chronic kidney disease and anemia", "Median 16 months", "epo"),
  study("thymosin-alpha-1", "tests", "Sepsis", "28 days", "thymosin-alpha-1"),
  study("becaplermin", "diabetic-ulcer", "Diabetic ulcers", "Up to 20 weeks", "becaplermin"),
  study("calcitonin", "proof", "Postmenopausal osteoporosis", "5 years", "calcitonin"),
  study("teriparatide", "fracture-prevention", "Postmenopausal osteoporosis", "Median 21 months", "teriparatide"),
  study("teduglutide", "steps", "Short bowel syndrome", "24 weeks", "teduglutide"),
  study("plecanatide", "plecanatide-phase-3", "Chronic idiopathic constipation", "12 weeks", "plecanatide"),
  study("cagrilintide", "cagrilintide-phase-2", "Overweight or obesity without diabetes", "26 weeks", "cagrilintide", "liraglutide"),
  study("survodutide", "survodutide-phase-2", "Overweight or obesity without diabetes", "46 weeks", "survodutide"),
  study("mazdutide", "mazdutide-phase-2", "Overweight or obesity", "24 weeks", "mazdutide"),
  study("retatrutide", "retatrutide-phase-2", "Overweight or obesity", "48 weeks", "retatrutide"),
  study("goserelin", "poems-s0230", oncology, "24 months", "goserelin"),
  study("darbepoetin", "treat", "Diabetes with kidney disease and anemia", "Duration unspecified in abstract", "darbepoetin"),
  study("lanreotide", "clarinet", oncology, "24 months", "lanreotide"),
  study("palifermin", "transplant", oncology, "28 days", "palifermin"),
  study("pegfilgrastim", "docetaxel", oncology, "During chemotherapy", "pegfilgrastim"),
  study("octreotide", "promid", oncology, "Event-driven", "octreotide"),
  study("pasireotide", "acromegaly", "Acromegaly", "12 months", "pasireotide", "octreotide"),
  study("filgrastim", "g-csf", oncology, "During chemotherapy", "filgrastim"),
  study("insulin-degludec", "devote", diabetes, "Event-driven", "insulin-degludec", "insulin-glargine"),
  study("insulin-detemir", "detemir-glargine", diabetes, "52 weeks", "insulin-detemir", "insulin-glargine"),
  study("insulin-glulisine", "getgoal-duo-2", diabetes, "26 weeks", "insulin-glulisine", "lixisenatide"),
  study("dulaglutide", "rewind", diabetes, "Median 5.4 years", "dulaglutide"),
  study("exenatide", "exscel", diabetes, "Median 3.2 years", "exenatide"),
  study("lixisenatide", "elixa", diabetes, "Median 25 months", "lixisenatide"),
  study("semaglutide", "step-1", "Overweight or obesity without diabetes", "68 weeks", "semaglutide"),
  study("tirzepatide", "surpass-2", diabetes, "40 weeks", "tirzepatide", "semaglutide"),
  study("liraglutide", "leader", diabetes, "Median 3.8 years", "liraglutide"),
  study("surmount-5", "surmount-5", "Overweight or obesity without diabetes", "72 weeks", "tirzepatide", "semaglutide"),
  study("award-6", "award-6", diabetes, "26 weeks", "dulaglutide", "liraglutide"),
  study("getgoal-x", "getgoal-x", diabetes, "24 weeks", "lixisenatide", "exenatide"),
];

export function trialsFor(slug: string, claims: Claim[]) {
  return trials.flatMap(chart => {
    if (!chart.arms.includes(slug)) return [];
    const finding = claims.find(c => c.id === chart.claim && c.tier === "clinical" &&
      !c.placeholder && c.checkedOn && c.limitation &&
      c.url === `https://pubmed.ncbi.nlm.nih.gov/${chart.pmid}/`);
    return finding ? [{ finding, chart }] : [];
  }).sort((a, b) => Number(b.chart.primary === slug) - Number(a.chart.primary === slug));
}
