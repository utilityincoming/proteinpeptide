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
  unit: "%" | " pp" | " months";
  decimals: number;
  scaleEnd: number;
  groups: readonly (readonly [label: string, value: number, role?: "comparator"])[];
};

// Group estimates from the study reports, with the comparator last.
// Negative changes share a direction. Never mix directions on a magnitude axis.
const charts: Record<string, TrialChart & { pmid: string; claim: string }> = {
  abaloparatide: {
    claim: "pmid-27533157", pmid: "27533157", trial: "ACTIVE",
    study: {
      participants: 2463, registryId: "NCT01343004",
      population: "Postmenopausal women with osteoporosis.",
      design: "Researchers randomly assigned 2,463 women to abaloparatide, placebo or open-label teriparatide. The primary comparison blinded participants and investigators to abaloparatide or placebo.",
      endpoint: "Researchers compared spine X-rays before and after treatment to identify new vertebral fractures over 18 months.",
      chartLimit: "The primary analysis required evaluable X-rays at both assessments. The open-label teriparatide group fell outside this comparison.",
    },
    title: "New vertebral fractures in ACTIVE",
    caption: "The trial registry reports new vertebral fractures in 4 of 690 women on abaloparatide and 30 of 711 on placebo. The bars show percentages calculated from these counts.",
    unit: "%", decimals: 1, scaleEnd: 6,
    groups: [["Abaloparatide", 0.6], ["Placebo", 4.2, "comparator"]],
  },
  calcitonin: {
    claim: "pmid-10996576", pmid: "10996576", trial: "PROOF",
    study: {
      participants: 1255,
      population: "Postmenopausal women with established osteoporosis.",
      design: "The five-year double-blind trial randomly assigned women to three nasal salmon calcitonin groups or placebo. All groups received calcium and vitamin D.",
      endpoint: "Spine X-rays showed whether a woman developed a new vertebral fracture. The primary comparison paired the 200 IU group with placebo.",
      chartLimit: "Follow-up varied. Only 511 women completed five years. Neither the 100 IU nor the 400 IU group differed significantly from placebo for this outcome.",
    },
    title: "New vertebral fractures in PROOF",
    caption: "The bars show percentages calculated from the primary comparison counts. Follow-up varied, so these percentages do not estimate risk at a fixed five-year point.",
    unit: "%", decimals: 1, scaleEnd: 30,
    groups: [["Nasal salmon calcitonin 200 IU", 17.8], ["Placebo", 25.9, "comparator"]],
  },
  plecanatide: {
    claim: "pmid-28169285", pmid: "28169285", trial: "CIC3",
    study: {
      participants: 1394, registryId: "NCT01982240",
      population: "Adults with chronic idiopathic constipation.",
      design: "The double-blind trial randomly assigned 1,394 people. The efficacy analysis included 453 in the 3 mg group, 441 in the 6 mg group and 452 in the placebo group.",
      endpoint: "A qualifying week required at least three complete spontaneous bowel movements and at least one more than at baseline. Participants had to qualify in at least 9 of 12 weeks, including at least 3 of the final 4.",
      chartLimit: "The percentages describe sustained response under the trial definition. They do not show the average change in weekly bowel movements.",
    },
    title: "Durable response over 12 weeks",
    caption: "Percentage of the 1,346 participants in the efficacy analysis who met the durable response criteria in CIC3.",
    unit: "%", decimals: 1, scaleEnd: 30,
    groups: [["Plecanatide 3 mg", 21.0], ["Plecanatide 6 mg", 19.5], ["Placebo", 10.2, "comparator"]],
  },
  teriparatide: {
    claim: "pmid-11346808", pmid: "11346808", trial: "Vertebral fracture trial",
    study: {
      participants: 1637,
      population: "Postmenopausal women with previous vertebral fractures.",
      design: "Researchers randomly assigned women to one of two parathyroid hormone (1–34) groups or placebo. Median observation time was 21 months.",
      endpoint: "Researchers compared spinal X-rays from the start and end of the study to identify new vertebral fractures.",
      chartLimit: "The percentages describe women with new vertebral fractures. They exclude fractures elsewhere and do not establish a difference between the two active groups.",
    },
    title: "New vertebral fractures",
    caption: "Percentage of women with a new vertebral fracture on follow-up X-rays. Median follow-up was 21 months.",
    unit: "%", decimals: 0, scaleEnd: 20,
    groups: [["Teriparatide 20 µg", 5], ["Teriparatide 40 µg", 4], ["Placebo", 14, "comparator"]],
  },
  goserelin: {
    claim: "pmid-25738668", pmid: "25738668", trial: "POEMS",
    study: {
      participants: 257, registryId: "NCT00068601",
      population: "Premenopausal women with operable hormone receptor-negative breast cancer.",
      design: "Researchers randomly assigned 257 women to chemotherapy with or without goserelin. Of 218 eligible women, 135 had complete data for the primary outcome.",
      endpoint: "At two years, ovarian failure required both six months without menstruation and a follicle-stimulating hormone level in the postmenopausal range.",
      chartLimit: "Missing data limit interpretation. The analysis included 66 women in the goserelin group and 69 in the chemotherapy-only group. Pregnancy was a separate outcome.",
    },
    title: "Ovarian failure at two years",
    caption: "Percentage with ovarian failure among the 135 women with complete two-year outcome data in POEMS.",
    unit: "%", decimals: 0, scaleEnd: 30,
    groups: [["Goserelin plus chemotherapy", 8], ["Chemotherapy alone", 22, "comparator"]],
  },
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
};

export function trialFor(slug: string, claims: Claim[]) {
  const chart = charts[slug];
  if (!chart) return;
  const finding = claims.find(c => c.id === chart.claim && c.tier === "clinical" &&
    !c.placeholder && c.checkedOn && c.limitation &&
    c.url === `https://pubmed.ncbi.nlm.nih.gov/${chart.pmid}/`);
  if (finding) return { finding, chart };
}
