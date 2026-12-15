import type { Claim } from "./compound";

export type TrialChart = {
  trial: string;
  title: string;
  caption: string;
  unit: "%" | " pp";
  decimals: number;
  groups: readonly (readonly [string, number])[];
};

// Group estimates from each abstract's Results, in publication order.
// Negative changes share a direction. Never mix directions on a magnitude axis.
const charts: Record<string, TrialChart & { pmid: string; claim: string }> = {
  semaglutide: {
    claim: "semaglutide-step1", pmid: "33567185", trial: "STEP 1",
    title: "Weight change at 68 weeks",
    caption: "Mean body weight change from baseline",
    unit: "%", decimals: 1,
    groups: [["Semaglutide", -14.9], ["Placebo", -2.4]],
  },
  tirzepatide: {
    claim: "pmid-34170647", pmid: "34170647", trial: "SURPASS-2",
    title: "HbA1c change at 40 weeks",
    caption: "Estimated mean change from baseline in percentage points (pp)",
    unit: " pp", decimals: 2,
    groups: [["Tirzepatide 5 mg", -2.01], ["Tirzepatide 10 mg", -2.24],
      ["Tirzepatide 15 mg", -2.30], ["Semaglutide 1 mg", -1.86]],
  },
  liraglutide: {
    claim: "pmid-27295427", pmid: "27295427", trial: "LEADER",
    title: "Cardiovascular events in LEADER",
    caption: "Participants with a first composite event over a median of 3.8 years",
    unit: "%", decimals: 1,
    groups: [["Liraglutide", 13.0], ["Placebo", 14.9]],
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
