import { getCompound } from "./catalog";
import { citedClaims } from "./compound";

type Row = { outcome: string; treated: string; control: string; result: string };
type Study = { claim: string; name: string; rows: Row[] };

export type NullResult = {
  id: string;
  compound: string;
  title: string;
  asked: string;
  found: string;
  limit: string;
  treatedLabel: string;
  controlLabel: string;
  studies: Study[];
};

type Section = { id: string; title: string; intro: string; entries: NullResult[] };

// Figures come from the abstract of each cited paper, checked on 2026-12-25.
// The TESTS hazard ratio uses the BMJ correction in correction-notices.ts.
export const nullResultSections: Section[] = [
  {
    id: "conflicts",
    title: "Trials that point in different directions",
    intro: "A smaller trial hinted at a benefit. A larger trial of the same question did not confirm it.",
    entries: [
      {
        id: "thymosin-alpha-1-sepsis",
        compound: "thymosin-alpha-1",
        title: "Thymosin alpha-1 and survival in sepsis",
        asked: "Does thymosin alpha-1 lower the chance of dying within 28 days?",
        found: "ETASS recorded fewer deaths with thymosin alpha-1, but its two statistical tests fell on either side of the usual 0.05 cutoff. TESTS enrolled about three times as many people and found nearly equal death rates.",
        limit: "The trials differ in more than size. ETASS was single-blind and enrolled people with severe sepsis. TESTS was double-blind, used a placebo and applied a later definition of sepsis. The first ratio compares risks and the second compares rates over time.",
        treatedLabel: "Thymosin alpha-1", controlLabel: "Control or placebo",
        studies: [
          { claim: "pmid-23327199", name: "ETASS, 361 participants", rows: [
            { outcome: "Death within 28 days", treated: "26.0%", control: "35.0%", result: "Relative risk 0.74 (95% CI 0.54 to 1.02). P = 0.062, or 0.049 by log-rank test" },
          ] },
          { claim: "pmid-39814420", name: "TESTS, 1,089 participants analyzed", rows: [
            { outcome: "Death within 28 days", treated: "23.4%", control: "24.1%", result: "Corrected hazard ratio 0.97 (95% CI 0.76 to 1.24)" },
          ] },
        ],
      },
    ],
  },
  {
    id: "no-difference",
    title: "Main results with no significant difference",
    intro: "Each trial set out to detect a benefit over placebo. The main comparison did not show one.",
    entries: [
      {
        id: "darbepoetin-treat",
        compound: "darbepoetin",
        title: "Darbepoetin alfa and cardiovascular or kidney outcomes",
        asked: "Does treating anemia with darbepoetin alfa prevent deaths, cardiovascular events or kidney failure in people with type 2 diabetes and chronic kidney disease?",
        found: "Neither main outcome differed significantly. Stroke was more common with darbepoetin alfa. Fewer people in that group received red-cell transfusions, 297 compared with 496.",
        limit: "Participants were not on dialysis. People in the placebo group could receive rescue darbepoetin alfa when hemoglobin fell below 9.0 g/dL, so the trial compared two ways of managing anemia.",
        treatedLabel: "Darbepoetin alfa (2,012)", controlLabel: "Placebo (2,026)",
        studies: [{ claim: "pmid-19880844", name: "TREAT, 4,038 participants", rows: [
          { outcome: "Death or a cardiovascular event", treated: "632", control: "602", result: "Hazard ratio 1.05 (95% CI 0.94 to 1.17), P = 0.41" },
          { outcome: "Death or end-stage kidney disease", treated: "652", control: "618", result: "Hazard ratio 1.06 (95% CI 0.95 to 1.19), P = 0.29" },
          { outcome: "Stroke", treated: "101", control: "53", result: "Hazard ratio 1.92 (95% CI 1.38 to 2.68), P < 0.001" },
        ] }],
      },
      {
        id: "exenatide-exscel",
        compound: "exenatide",
        title: "Extended-release exenatide and cardiovascular events",
        asked: "Is once-weekly exenatide as safe as placebo for the heart, and does it also prevent cardiovascular events?",
        found: "The trial met its safety test, called noninferiority. It narrowly missed its test for a benefit, called superiority (P = 0.06).",
        limit: "Meeting the safety test does not show prevention. The result applies to the extended-release form in people with type 2 diabetes, followed for a median of 3.2 years.",
        treatedLabel: "Exenatide (7,356)", controlLabel: "Placebo (7,396)",
        studies: [{ claim: "pmid-28910237", name: "EXSCEL, 14,752 participants", rows: [
          { outcome: "Cardiovascular death, nonfatal heart attack or nonfatal stroke", treated: "839 (11.4%)", control: "905 (12.2%)", result: "Hazard ratio 0.91 (95% CI 0.83 to 1.00)" },
        ] }],
      },
      {
        id: "ipamorelin-bowel-surgery",
        compound: "ipamorelin",
        title: "Ipamorelin and recovery after bowel surgery",
        asked: "Does ipamorelin help people tolerate a solid meal sooner after part of the bowel is removed?",
        found: "The median time was about seven hours shorter with ipamorelin. The difference was not statistically significant.",
        limit: "This small phase 2 trial enrolled people with a broad range of conditions. It cannot rule out a modest effect, and it does not show that ipamorelin and placebo are equivalent.",
        treatedLabel: "Ipamorelin", controlLabel: "Placebo",
        studies: [{ claim: "pmid-25331030", name: "Phase 2 trial, 114 participants analyzed", rows: [
          { outcome: "Median time to first tolerated solid meal", treated: "25.3 hours", control: "32.6 hours", result: "P = 0.15" },
        ] }],
      },
      {
        id: "ll-37-leg-ulcers",
        compound: "ll-37",
        title: "LL-37 and healing of venous leg ulcers",
        asked: "Does LL-37 on the wound, added to compression therapy, help hard-to-heal leg ulcers close?",
        found: "Neither strength of LL-37 improved healing significantly in the full study population. A later analysis reported better healing in people whose ulcers measured at least 10 cm².",
        limit: "The large-ulcer analysis was post hoc, meaning it was chosen after the trial. The authors call for a further study designed to test it. Several authors worked for the company developing LL-37.",
        treatedLabel: "LL-37, two strengths", controlLabel: "Placebo",
        studies: [{ claim: "pmid-34687253", name: "HEAL LL-37, 148 participants", rows: [
          { outcome: "Healing in the full study population", treated: "No figure in the abstract", control: "No figure in the abstract", result: "No significant difference" },
        ] }],
      },
    ],
  },
  {
    id: "split-results",
    title: "Results that depend on the measure",
    intro: "One measure showed no significant difference while another did. Check which one the trial named as its main outcome.",
    entries: [
      {
        id: "desmopressin-nocturia",
        compound: "desmopressin",
        title: "Desmopressin and nighttime urination in women",
        asked: "Does desmopressin reduce the number of times women wake at night to urinate?",
        found: "The main measure, nighttime voids, did not differ significantly from placebo. Time to the first awakening was significantly longer with desmopressin.",
        limit: "The second measure cannot replace the main one. A companion trial in men, reported in the same paper, did find significantly fewer nighttime voids at both strengths tested.",
        treatedLabel: "Desmopressin", controlLabel: "Placebo",
        studies: [{ claim: "pmid-31397969", name: "Phase 3 trial, 190 women", rows: [
          { outcome: "Change in nighttime voids (main outcome)", treated: "−1.11", control: "No figure in the abstract", result: "P = 0.0975" },
          { outcome: "Time to first awakening to void", treated: "116.11 minutes longer", control: "No figure in the abstract", result: "P = 0.0257" },
        ] }],
      },
      {
        id: "ghk-cu-laser-resurfacing",
        compound: "ghk-cu",
        title: "GHK-Cu skin care after laser resurfacing",
        asked: "Does a GHK-Cu skin care regimen speed recovery or improve skin after carbon dioxide laser treatment?",
        found: "Computer analysis and blinded evaluators found no significant difference in how soon redness cleared. Wrinkles and overall skin quality improved in both groups, with no difference between them. Participants using GHK-Cu rated their own skin quality higher.",
        limit: "Only 13 people completed the study, so it could easily miss a real difference. The abstract does not say whether participants knew which regimen they used, which matters for a self-rating.",
        treatedLabel: "GHK-Cu regimen", controlLabel: "Regimen without GHK-Cu",
        studies: [{ claim: "pmid-16847171", name: "Randomized study, 13 participants completed", rows: [
          { outcome: "Time for redness to clear", treated: "No figure in the abstract", control: "No figure in the abstract", result: "No significant difference" },
          { outcome: "Participant rating of skin quality", treated: "Higher", control: "Lower", result: "P = 0.04" },
        ] }],
      },
    ],
  },
];

export function nullResultClaim(compound: string, id: string) {
  const record = getCompound(compound);
  const claim = record && citedClaims(record).find(c => c.id === id);
  if (!record || !claim) throw new Error(`Missing claim ${compound}#${id}`);
  return { record, claim };
}
