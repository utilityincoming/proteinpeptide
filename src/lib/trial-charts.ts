import type { Claim } from "./compound";

export type TrialChart = {
  trial: string;
  title: string;
  caption: string;
  unit: "%" | " pp" | " months";
  decimals: number;
  scaleEnd: number;
  groups: readonly (readonly [label: string, value: number, role?: "comparator"])[];
};

// Group estimates from each abstract's Results, with the comparator last.
// Negative changes share a direction. Never mix directions on a magnitude axis.
const charts: Record<string, TrialChart & { pmid: string; claim: string }> = {
  octreotide: {
    claim: "pmid-19704057", pmid: "19704057", trial: "PROMID",
    title: "Time to tumor progression",
    caption: "Median time to tumor progression in the PROMID interim analysis.",
    unit: " months", decimals: 1,
    scaleEnd: 16,
    groups: [["Long-acting octreotide", 14.3], ["Placebo", 6, "comparator"]],
  },
  pasireotide: {
    claim: "pmid-24423324", pmid: "24423324", trial: "Acromegaly trial",
    title: "Biochemical control at 12 months",
    caption: "Patients who met both criteria at month 12, with normal IGF-1 and growth hormone below 2.5 μg/L.",
    unit: "%", decimals: 1,
    scaleEnd: 40,
    groups: [["Long-acting pasireotide", 31.3], ["Long-acting octreotide", 19.2, "comparator"]],
  },
  filgrastim: {
    claim: "pmid-1711156", pmid: "1711156", trial: "G-CSF trial",
    title: "Fever with neutropenia",
    caption: "Patients with at least one episode during chemotherapy for small-cell lung cancer.",
    unit: "%", decimals: 0,
    scaleEnd: 100,
    groups: [["Recombinant methionyl G-CSF", 40], ["Placebo", 77, "comparator"]],
  },
  "insulin-degludec": {
    claim: "pmid-28605603", pmid: "28605603", trial: "DEVOTE",
    title: "Cardiovascular events in DEVOTE",
    caption: "Participants with cardiovascular death, nonfatal heart attack or nonfatal stroke during the trial. Only the first event counted.",
    unit: "%", decimals: 1,
    scaleEnd: 10,
    groups: [["Insulin degludec", 8.5], ["Insulin glargine U100", 9.3, "comparator"]],
  },
  "insulin-detemir": {
    claim: "pmid-18204830", pmid: "18204830", trial: "52-week trial",
    title: "HbA1c at 52 weeks",
    caption: "Mean HbA1c at the end of the trial in people starting insulin alongside other glucose-lowering medicines.",
    unit: "%", decimals: 1,
    scaleEnd: 8,
    groups: [["Insulin detemir", 7.2], ["Insulin glargine", 7.1, "comparator"]],
  },
  "insulin-glulisine": {
    claim: "pmid-27222510", pmid: "27222510", trial: "GetGoal Duo-2",
    title: "HbA1c at 26 weeks",
    caption: "Mean HbA1c 26 weeks after randomization. Each group continued insulin glargine alongside the treatment shown.",
    unit: "%", decimals: 1,
    scaleEnd: 8,
    groups: [["Lixisenatide", 7.2], ["Insulin glulisine (once daily)", 7.2, "comparator"], ["Insulin glulisine (three times daily)", 7.0, "comparator"]],
  },
  dulaglutide: {
    claim: "pmid-31189511", pmid: "31189511", trial: "REWIND",
    title: "Cardiovascular events in REWIND",
    caption: "Participants with a first composite event over a median of 5.4 years. The trial counted deaths of unknown cause as cardiovascular deaths.",
    unit: "%", decimals: 1,
    scaleEnd: 16,
    groups: [["Dulaglutide", 12.0], ["Placebo", 13.4, "comparator"]],
  },
  exenatide: {
    claim: "pmid-28910237", pmid: "28910237", trial: "EXSCEL",
    title: "Cardiovascular events in EXSCEL",
    caption: "Participants with cardiovascular death, nonfatal heart attack or nonfatal stroke over a median of 3.2 years. Only the first event counted.",
    unit: "%", decimals: 1,
    scaleEnd: 16,
    groups: [["Extended-release exenatide", 11.4], ["Placebo", 12.2, "comparator"]],
  },
  lixisenatide: {
    claim: "pmid-26630143", pmid: "26630143", trial: "ELIXA",
    title: "Cardiovascular events in ELIXA",
    caption: "Participants with cardiovascular death, heart attack, stroke or hospitalization for unstable angina over a median of 25 months.",
    unit: "%", decimals: 1,
    scaleEnd: 16,
    groups: [["Lixisenatide", 13.4], ["Placebo", 13.2, "comparator"]],
  },
  semaglutide: {
    claim: "semaglutide-step1", pmid: "33567185", trial: "STEP 1",
    title: "Weight change at 68 weeks",
    caption: "Mean body weight change from baseline",
    unit: "%", decimals: 1,
    scaleEnd: -16,
    groups: [["Semaglutide", -14.9], ["Placebo", -2.4, "comparator"]],
  },
  tirzepatide: {
    claim: "pmid-34170647", pmid: "34170647", trial: "SURPASS-2",
    title: "HbA1c change at 40 weeks",
    caption: "Estimated mean change from baseline in percentage points (pp)",
    unit: " pp", decimals: 2,
    scaleEnd: -3,
    groups: [["Tirzepatide 5 mg", -2.01], ["Tirzepatide 10 mg", -2.24],
      ["Tirzepatide 15 mg", -2.30], ["Semaglutide 1 mg", -1.86, "comparator"]],
  },
  liraglutide: {
    claim: "pmid-27295427", pmid: "27295427", trial: "LEADER",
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
