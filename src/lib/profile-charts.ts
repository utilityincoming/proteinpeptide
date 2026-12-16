import { humanStudies } from "./human-studies";
import type { Claim } from "./compound";
import type { TrialChart } from "./trial-charts";

// These figures describe measurements or reports on one profile. They do not
// identify the compound as a trial intervention, even when a trial supplied data.
type Observation = Pick<TrialChart, "title" | "caption" | "groups" | "table" | "decimals" | "scaleEnd"> & {
  pmid: string;
  unit: TrialChart["unit"];
  participants: number | null;
  population: string;
  design: string;
  duration: string;
  comparator: string;
  endpoint: string;
};

const fasting = {
  pmid: "21593292", participants: 23, population: "Type 1 diabetes",
  design: "The same participants used insulin detemir and NPH insulin in randomized order. Both periods included insulin aspart at meals.",
  duration: "16 weeks per period", comparator: "Insulin periods",
  table: { label: "Table 2 · Fasting hormones", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3120205/#T2" },
  unit: " ng/mL", decimals: 2,
} as const;

const referenceCharts: Record<string, Observation> = {};
for (const [slug, study] of Object.entries(humanStudies)) {
  const { chart, pmid, year } = study;
  if (!chart) continue;
  const repeated = slug === "renin" || slug === "transthyretin";
  const genetics = chart.unit === " people";
  const comparator = genetics ? "Single cohort" : repeated ? "Within-group baseline" : "Study groups";
  referenceCharts[slug] = {
    ...chart, pmid, comparator,
    endpoint: genetics ? "globin-variants" : "reference-measurements",
    design: study.text,
    duration: slug === "renin" ? "4 weeks" : slug === "transthyretin" ? "Variable follow-up" : "Group assessment",
    caption: [chart.population, chart.participants ? study.source + " (" + year + ")" : "Total sample size unavailable in abstract"].join(" · "),
  };
}

export const observations: Readonly<Record<string, Observation>> = {
  ...referenceCharts,
  adiponectin: {
    ...fasting, endpoint: "fasting-hormones", title: "Fasting adiponectin across insulin periods",
    caption: "Mean concentrations were similar after both insulin periods (P = 0.953). The study measured naturally occurring adiponectin.",
    decimals: 1, scaleEnd: 16000, groups: [["NPH insulin", 13650.2], ["Insulin detemir", 13680.4]],
  },
  leptin: {
    ...fasting, endpoint: "fasting-hormones", title: "Fasting leptin across insulin periods",
    caption: "Mean fasting leptin was lower after the detemir period (P = 0.039). Participants received insulin while researchers measured leptin.",
    scaleEnd: 12, groups: [["NPH insulin", 10.83], ["Insulin detemir", 9.45]],
  },
  resistin: {
    ...fasting, endpoint: "fasting-hormones", title: "Fasting resistin across insulin periods",
    caption: "Mean fasting resistin was higher after the detemir period (P = 0.047). Participants received insulin while researchers measured resistin.",
    scaleEnd: 14, groups: [["NPH insulin", 9.46], ["Insulin detemir", 11.83]],
  },
  fgf21: {
    pmid: "35723225", endpoint: "fasting-hormones", title: "Fasting total FGF21 over three years",
    participants: 46, population: "Type 2 diabetes", duration: "3 years", comparator: "Diabetes treatment groups",
    design: "Researchers measured FGF21 in 21 participants receiving conventional therapy and 25 receiving triple therapy.",
    caption: "Mean total plasma FGF21 fell in the triple therapy group. The difference in changes between groups had P < 0.01. The paper reports bioactive FGF21 separately.",
    table: { label: "Table 1 · Fasting measurements", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9291413/#T1" },
    unit: " pg/mL", decimals: 1, scaleEnd: 600,
    groups: [["Conventional · baseline", 492.6], ["Conventional · year 3", 563.5], ["Triple · baseline", 538.9], ["Triple · year 3", 331.9]],
  },
  fgf23: {
    pmid: "37991698", endpoint: "blood-levels", title: "Intact FGF23 by developmental stage",
    participants: 282, population: "Healthy infants through adolescents", duration: "Single assessment", comparator: "Developmental groups",
    design: "The healthy sample included 30 infants, 147 prepubertal, 59 pubertal and 46 postpubertal participants. The chart excludes 20 patients with rickets.",
    caption: "Mean intact plasma FGF23 measured with the same assay in four groups. Each group represents different people.",
    table: { label: "Table 1 · Healthy participants", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10965647/#Tab1" },
    unit: " pg/mL", decimals: 1, scaleEnd: 60,
    groups: [["Infants", 49.7], ["Prepubertal", 34.9], ["Pubertal", 47.2], ["Postpubertal", 39.4]],
  },
  humanin: {
    pmid: "34525397", endpoint: "blood-levels", title: "Serum Humanin at hospital admission",
    participants: 327, population: "Hospital inpatients", duration: "At admission", comparator: "Clinical groups",
    design: "Investigators classified patients at one hospital using clinical and angiography findings. The abstract gives the total sample size only.",
    caption: "Serum concentrations at admission differed across groups. These bars represent separate groups of patients at one time point.",
    unit: " pg/mL", decimals: 2, scaleEnd: 180,
    groups: [["Controls", 157.77], ["Angina", 124.22], ["Myocardial infarction", 67.17]],
  },
  shlp2: {
    pmid: "29212276", endpoint: "blood-levels", title: "Median serum SHLP2 before prostate biopsy",
    participants: 200, population: "Men undergoing prostate biopsy", duration: "Before biopsy", comparator: "Biopsy groups",
    design: "Investigators selected 100 men with prostate cancer and 100 with negative biopsies. They analyzed serum collected before biopsy.",
    caption: "Table 1 gives medians for the full groups. The association differed across the subgroups examined in the paper.",
    table: { label: "Table 1 · Cases and controls", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5706922/#T1" },
    unit: " pg/mL", decimals: 1, scaleEnd: 400,
    groups: [["Cancer on biopsy", 241], ["Negative biopsy", 361.5]],
  },
  "mots-c": {
    pmid: "33473109", endpoint: "exercise-markers", title: "Circulating MOTS-c during and after cycling",
    participants: 10, population: "Sedentary young men", duration: "Cycling and recovery", comparator: "Pre-exercise baseline",
    design: "Researchers measured circulating MOTS-c in the same ten men before, during and after exercise.",
    caption: "Serum levels relative to each participant’s starting value. Levels returned to baseline after four hours of recovery. Muscle measurements use a separate scale.",
    table: { label: "Figure 1d · Circulating MOTS-c", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7817689/#Fig1" },
    unit: "×", decimals: 1, scaleEnd: 2, groups: [["Before cycling", 1], ["During cycling", 1.6], ["After cycling", 1.5]],
  },
  follistatin: {
    pmid: "39895162", endpoint: "exercise-markers", title: "Follistatin before and after exercise training",
    participants: 66, population: "Adults aged 65 and older", duration: "12 weeks", comparator: "Exercise and control groups",
    design: "Two assisted living facilities enrolled 66 participants. Researchers randomized 33 to each group and 31 in each group finished.",
    caption: "The study compared exercise training with a control group. Follistatin was a blood measurement in both groups.",
    table: { label: "Table 3 · Exercise and control groups", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11788494/#jcsm13692-tbl-0003" },
    unit: " ng/mL", decimals: 2, scaleEnd: 80,
    groups: [["Exercise · baseline", 50.52], ["Exercise · week 12", 64.79], ["Control · baseline", 50], ["Control · week 12", 48.16]],
  },
  "bpc-157": {
    pmid: "34324435", endpoint: "knee-survey", title: "Knee pain reports in an uncontrolled survey",
    participants: 12, population: "People with knee pain", duration: "Variable follow-up", comparator: "Single cohort",
    design: "Researchers reached 16 of 17 people by phone. These counts exclude four who received a combination of peptides.",
    caption: "The bars divide the same 12 respondents by answer. There was no control group or standardized assessment of function.",
    unit: " people", decimals: 0, scaleEnd: 12, groups: [["Reported improvement", 11], ["Reported no improvement", 1]],
  },
  semax: {
    pmid: "12459874", endpoint: "ulcer-healing", title: "Ulcer healing in a combination treatment report",
    participants: null, population: "Refractory peptic ulcers", duration: "14 days", comparator: "Reported control group",
    design: "The authors studied Semax alongside other ulcer treatments. The abstract gives no group sizes or allocation method.",
    caption: "The abstract reports percentages at day 14 without denominators or uncertainty estimates. The groups may have differed at baseline.",
    unit: "%", decimals: 1, scaleEnd: 100, groups: [["Combination with Semax", 89.5], ["Control group", 30.8]],
  },
};

export function observationFor(slug: string, claims: Claim[]) {
  const data = observations[slug];
  if (!data) return;
  const finding = claims.find(c => c.id === "pmid-" + data.pmid && c.tier === "clinical" &&
    !c.placeholder && c.checkedOn && c.url === `https://pubmed.ncbi.nlm.nih.gov/${data.pmid}/`);
  if (!finding?.limitation) return;
  const chart = {
    ...data, publicationId: data.pmid, claim: finding.id, trial: data.title,
    path: `/compounds/${slug}#clinical-chart`,
    study: {
      participants: data.participants, population: data.population, design: data.design,
      endpoint: data.title, chartLimit: finding.limitation,
    },
  };
  return { finding, chart };
}
