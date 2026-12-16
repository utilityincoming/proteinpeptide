// Source-level notes can appear on multiple profiles. Keep the role of each
// intervention and marker explicit. Chart eligibility stays with trial-charts.
type Review = {
  kind: "Regulatory record" | "Biomarker" | "Diagnostic test" | "Clinical outcome" | "Physiology" | "Safety analysis";
  context: string;
  chartGap?: string;
  registry?: { id: string; description: string };
};

export const clinicalReviews: Partial<Record<string, Review>> = {
  "leuprolide-lupron-375": {
    kind: "Regulatory record",
    context: "Section 1 covers pain and lesions associated with endometriosis. The indication for anemia before surgery specifies iron therapy. Neither indication gives a comparative pain score.",
  },
  "pmid-38631460": {
    kind: "Biomarker",
    context: "The researchers measured plasma FGF21 after glucagon stimulation while holding insulin constant. The publication combines experiments. The registry’s 65 participants cannot serve as the denominator for this experiment.",
    registry: { id: "NCT04907721", description: "Related study, completed, phase inapplicable" },
  },
  "insulin-humulin": {
    kind: "Regulatory record",
    context: "Section 1 of the Humulin R label identifies the population and indication. The separate crossover study compared regular human insulin and lispro without establishing a brand-specific rate.",
  },
  "pmid-35723225": {
    kind: "Biomarker",
    context: "The parent trial enrolled 318 people. This three-year analysis measured fasting total and bioactive FGF21 in 46 adults with type 2 diabetes who received two different combinations of diabetes medicines.",
    registry: { id: "NCT01107717", description: "Parent trial, phase 4, completed" },
  },
  "pmid-34687253": {
    kind: "Clinical outcome",
    context: "Of 149 randomized participants, 148 received treatment and 144 entered the analysis. Each group had 13 confirmed closures. The authors adjusted the estimates for initial ulcer area and explored larger ulcers after the fact.",
  },
  "pmid-34324435": {
    kind: "Clinical outcome",
    context: "Researchers reviewed 17 charts and reached 16 people by phone. Four received a combination treatment. The 11 reports of improvement among the other 12 people lack an untreated comparison group.",
  },
  "pmid-33618074": {
    kind: "Biomarker",
    context: "Of 11 people with WNT1 or PLS3 mutations, six had repeat biopsies at 24 months. The biopsies measured bone FGF23 during teriparatide treatment.",
  },
  "pmid-33473109": {
    kind: "Biomarker",
    context: "Figure 1 tracks naturally occurring MOTS-c in muscle and blood after cycling in ten sedentary young men. The researchers tested the effects of administering MOTS-c in mice.",
  },
  "pmid-32342318": {
    kind: "Physiology",
    context: "The 52 volunteers underwent resting-state scans at baseline and after five and 20 minutes. Researchers measured connectivity between the right amygdala and temporal cortex in three groups.",
    chartGap: "The abstract gives no group sizes or numerical connectivity changes. Brain imaging cannot establish anxiety relief.",
  },
  "pmid-32271093": {
    kind: "Biomarker",
    context: "The same ten men contributed samples immediately after exercise and four hours later. Humanin and SHLP2 were separate measurements. Plasma SHLP2 did not show the acute rise seen with Humanin.",
  },
  "pmid-30485501": {
    kind: "Diagnostic test",
    context: "The parent trial enrolled 800 people. This analysis used a cosyntropin test in 635 patients to examine whether cortisol response predicted time to clinical stability with prednisone (326) or placebo (309).",
    registry: { id: "NCT00973154", description: "Parent trial, phase 3, completed" },
  },
  "pmid-27212224": {
    kind: "Biomarker",
    context: "The report follows serum FGF21 over 14 weeks in one person with mitochondrial diabetes. A single observation cannot separate treatment effects from other changes over time.",
  },
  "pmid-27150701": {
    kind: "Biomarker",
    context: "All 32 participants received glargine and detemir in successive 24-week periods without a washout. The leptin-to-adiponectin ratio could reflect changes in either hormone or carryover between periods.",
  },
  "pmid-26652766": {
    kind: "Biomarker",
    context: "Differences between arterial and venous concentrations helped identify liver release at rest and during exercise. The abstract gives no participant count for this experiment. The tissue experiments address a separate question.",
  },
  "pmid-24433825": {
    kind: "Clinical outcome",
    context: "Researchers identified 71 patients and analyzed 37 girls and six boys. The average interval to first menstruation concerns the 26 of 30 girls with central precocious puberty who reached that milestone during follow-up.",
  },
  "pmid-24423324": {
    kind: "Biomarker",
    context: "The 358 participants received pasireotide or octreotide. Researchers used IGF-1 and growth hormone to define biochemical control at 12 months. Neither group received IGF-1.",
    registry: { id: "NCT00600886", description: "Phase 3, completed" },
  },
  "aod-9604-igf": {
    kind: "Safety analysis",
    context: "The report covers 893 participants across six trials. METAOD005 studied 300 adults for 12 weeks. METAOD006 enrolled 534 and randomized 502. Its reported IGF-1 changes at weeks 12 and 24 combine groups.",
    chartGap: "Table 1 omits group denominators and labels the 12-week changes in mmol/L. The later trial uses nmol/L. The units need confirmation before comparison.",
  },
  "pmid-23512415": {
    kind: "Biomarker",
    context: "Researchers tracked serum adiponectin for 24 months in 11 participants assigned regular insulin and 18 assigned insulin aspart. Some also received detemir.",
  },
  "pmid-22956346": {
    kind: "Physiology",
    context: "Among 24 women, investigators measured luteinizing hormone over an hour before and after exposure. The groups included ten women in the early follicular phase, six after menopause, four using a combined pill and four using an implant.",
    chartGap: "The groups differed in hormonal status. The integrated one-hour response cannot serve as a control for the 30-minute concentration in men.",
  },
  "pmid-21632807": {
    kind: "Physiology",
    context: "Six men took part in the acute experiment. Each of two infusion experiments involved four men. Only the acute experiment supplied the baseline and 30-minute values shown here.",
  },
  "pmid-21593292": {
    kind: "Biomarker",
    context: "The paper describes 23 participants with type 1 diabetes and two 16-week insulin periods. Energy expenditure was the primary outcome. Leptin and resistin were secondary measurements. The registry lists the trial as terminated.",
    registry: { id: "NCT00509925", description: "Phase 4, terminated" },
  },
  "pmid-21300339": {
    kind: "Clinical outcome",
    context: "Investigators randomized 47 women and collected baseline data from 40. Table 3 gives 48-week pain scores for 10 of 21 assigned leuprolide with add-back therapy and 14 of 26 assigned continuous oral contraception.",
  },
  "pmid-20554713": {
    kind: "Biomarker",
    context: "The pooled analysis covers 806 adults across two phase 3 studies. Tesamorelin and placebo were the treatment groups. Visceral fat area at 26 weeks and circulating IGF-1 are different outcomes.",
  },
  "pmid-18454096": {
    kind: "Clinical outcome",
    context: "Researchers compared Selank (30 patients) with medazepam (32 patients) using Hamilton, Zung and Clinical Global Impression scales. The paper also describes a blood marker.",
    chartGap: "The abstract supplies neither group scores at a common visit nor a margin for testing equivalence.",
  },
  "pmid-17192294": {
    kind: "Clinical outcome",
    context: "The paper reports on 76 children. It compares height velocity before treatment with the first year of treatment in the same cohort. The registry’s enrollment of 92 covers a wider population.",
    registry: { id: "NCT00571727", description: "Phase 2/3, completed" },
  },
  "pmid-16847171": {
    kind: "Clinical outcome",
    context: "Thirteen people completed the laser resurfacing study. Blinded observers measured how long redness lasted. Participants also completed a questionnaire before treatment and at 12 weeks.",
    chartGap: "The abstract gives no time to resolution per group. A difference in patient satisfaction cannot stand in for the redness measurement.",
  },
  "pmid-16352683": {
    kind: "Physiology",
    context: "Two randomized double-blind trials followed healthy adults aged 21 to 61 for 28 and 49 days. The paper describes a 2- to 10-fold rise in mean growth hormone for at least six days after a single exposure.",
    chartGap: "The abstract gives a range across conditions without arm sizes or matching placebo values. The separate HIV study enrolled a different population.",
  },
  "igf1-mecasermin": {
    kind: "Regulatory record",
    context: "The FDA letter records the original Increlex approval in 2005. It cannot establish current labeling or quantify growth in a particular cohort.",
  },
  "pmid-16009165": {
    kind: "Clinical outcome",
    context: "The 185-person study compared cetrorelix and ganirelix. Researchers defined absence of a premature surge as luteinizing hormone below 10 IU/L on the trigger day. Neither group had a reported surge.",
    chartGap: "The registry has no posted results and the abstract gives no group denominators. Zero observed events cannot establish equivalence.",
    registry: { id: "NCT00298025", description: "Matching design and enrollment, phase 4, completed" },
  },
  "pmid-16038370": {
    kind: "Clinical outcome",
    context: "The study randomized 59 women with confirmed endometriosis in Taiwan. Investigators measured both the laparoscopy score and total symptom severity at 90 and 180 days.",
    chartGap: "The abstract reports no significant difference. It omits the mean changes and numbers assessed by group at each visit.",
  },
  "pmid-15699539": {
    kind: "Physiology",
    context: "The same seven men attended both visits at least a week apart. The authors report the average individual percentage difference and the mean energy intake per kilogram under each condition.",
  },
  "pmid-15177700": {
    kind: "Physiology",
    context: "Seven volunteers took part in a placebo comparison. Researchers reported growth hormone across the full night, but the findings for cortisol and stage 4 sleep concern the first half of the night.",
    chartGap: "The abstract gives neither overnight growth hormone means by condition nor a numerical difference between them.",
  },
  "pmid-15292323": {
    kind: "Biomarker",
    context: "Twelve adolescents continued growth hormone and 12 stopped. In the group that stopped, mean IGF-I Z scores were −1.62 at baseline and −2.52 at both six and 12 months. These scores measure hormone levels relative to a reference population.",
    chartGap: "The abstract describes stable levels in the continuation group without giving the matching means. Stability cannot be entered as zero change.",
  },
  "pmid-12195242": {
    kind: "Clinical outcome",
    context: "The abstract mentions a positive clinical effect in 90% of cases involving degenerative retinal lesions. It does not say what visual function researchers measured or how much it changed.",
    chartGap: "The percentage lacks a denominator, comparison group, time point and definition of response.",
  },
  "pmid-9509075": {
    kind: "Physiology",
    context: "The pretreatment analysis separates 11 patients with macroprolactinomas, nine with microprolactinomas and 13 healthy participants. The two-hour integrated response and the peak concentration use different units.",
  },
  "pmid-8772599": {
    kind: "Clinical outcome",
    context: "Of 110 children treated, 86 qualified for the efficacy analysis. The study tracked height velocity at six and 12 months within an open-label cohort without a parallel control group.",
  },
  "pmid-8558223": {
    kind: "Clinical outcome",
    context: "E1684 randomized 287 patients after surgery. The later report lists 146 in the interferon group and 140 under observation. The relapse-free survival difference persisted, while the overall survival difference was no longer statistically significant.",
  },
  "pmid-8637402": {
    kind: "Physiology",
    context: "Three men received alternating exposures to saline and Melanotan II in a single-blind phase 1 study. Investigators assessed pigmentation by reflectance and visual inspection one week after the study exposures ended.",
    chartGap: "Two men showed increased pigmentation. The abstract gives no separate saline-period reflectance estimate or parallel control group.",
  },
  "pmid-17147644": {
    kind: "Clinical outcome",
    context: "The median percentages of plantar ulcer area closed were 98.5% with the copper gel and 60.8% with vehicle. The paper separately reports the proportion reaching at least 98% closure and infections after immediate treatment.",
    chartGap: "The abstract lacks a common assessment time and group counts for median area closure. The medians cannot establish the percentage of people who healed completely.",
  },
  "pmid-1299794": {
    kind: "Clinical outcome",
    context: "The 16-person parallel study used one adaptation night, one baseline night and three study nights. The authors describe weak differences in recorded sleep efficiency and latency and no change in subjective sleep quality.",
    chartGap: "The abstract gives no nightly group means. A change in the placebo group may partly explain the recorded differences.",
  },
  "pmid-3622582": {
    kind: "Clinical outcome",
    context: "In the 14-person study, researchers recorded sleep at placebo baseline and at the start and end of a seven-night treatment period. They also report observations from the first night afterward.",
    chartGap: "The abstract gives no numerical sleep efficiency for each period. These observations cannot be pooled with the separate five-night study.",
  },
};
