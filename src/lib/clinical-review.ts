// Source-level notes can appear on multiple profiles. Keep the role of each
// intervention and marker explicit. Chart eligibility stays with trial-charts.
type Review = {
  kind: "Regulatory record" | "Biomarker" | "Diagnostic test" | "Clinical outcome" | "Physiology" | "Safety analysis";
  context: string;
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
    context: "Researchers compared resting brain connectivity at baseline, five minutes and 20 minutes in 52 healthy volunteers. These scans cannot establish whether anxiety symptoms improved.",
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
    context: "The report covers about 900 participants across six placebo-controlled studies. The studies measured serum IGF-1 for safety. Their combined enrollment cannot serve as the sample for a single estimate.",
  },
  "pmid-23512415": {
    kind: "Biomarker",
    context: "Researchers tracked serum adiponectin for 24 months in 11 participants assigned regular insulin and 18 assigned insulin aspart. Some also received detemir.",
  },
  "pmid-22956346": {
    kind: "Physiology",
    context: "The one-hour luteinizing hormone measurements cover ten women in the early follicular phase, six after menopause and eight using contraception. Hormonal context differed across these groups.",
  },
  "pmid-21632807": {
    kind: "Physiology",
    context: "Six men took part in the acute experiment and four in each infusion experiment. Adding the experiment counts could count a participant twice. The measurements track hormone secretion.",
  },
  "pmid-21593292": {
    kind: "Biomarker",
    context: "The paper describes 23 participants with type 1 diabetes and two 16-week insulin periods. Energy expenditure was the primary outcome. Leptin and resistin were secondary measurements. The registry lists the trial as terminated.",
    registry: { id: "NCT00509925", description: "Phase 4, terminated" },
  },
  "pmid-21300339": {
    kind: "Clinical outcome",
    context: "Of 47 women assigned to oral contraception (26) or leuprolide with add-back therapy (21), 40 provided baseline data and 24 completed 48 weeks. A comparison of pain scores must account for missing follow-up.",
  },
  "pmid-20554713": {
    kind: "Biomarker",
    context: "The pooled analysis covers 806 adults across two phase 3 studies. Tesamorelin and placebo were the treatment groups. Visceral fat area at 26 weeks and circulating IGF-1 are different outcomes.",
  },
  "pmid-18454096": {
    kind: "Clinical outcome",
    context: "The study compared anxiety ratings in 30 patients receiving Selank and 32 receiving medazepam. The abstract describes similar changes without estimates for each group. This cannot establish equivalence.",
  },
  "pmid-17192294": {
    kind: "Clinical outcome",
    context: "The paper reports on 76 children. It compares height velocity before treatment with the first year of treatment in the same cohort. The registry’s enrollment of 92 covers a wider population.",
    registry: { id: "NCT00571727", description: "Phase 2/3, completed" },
  },
  "pmid-16847171": {
    kind: "Clinical outcome",
    context: "Thirteen people completed follow-up after laser resurfacing. Blinded observers assessed how long redness lasted. Patient satisfaction was a separate subjective measure.",
  },
  "pmid-16352683": {
    kind: "Physiology",
    context: "Two placebo-controlled trials lasting 28 and 49 days tested CJC-1295 in healthy adults. Researchers measured growth hormone and IGF-1. The abstract gives no sample count for each trial.",
  },
  "igf1-mecasermin": {
    kind: "Regulatory record",
    context: "The FDA letter records the original Increlex approval in 2005. It cannot establish current labeling or quantify growth in a particular cohort.",
  },
  "pmid-16009165": {
    kind: "Clinical outcome",
    context: "The trial compared cetrorelix and ganirelix in 185 participants. Neither group had a premature luteinizing hormone surge on the trigger day. The abstract lacks group denominators and zero events cannot establish equivalence.",
    registry: { id: "NCT00298025", description: "Matching design and enrollment, phase 4, completed" },
  },
  "pmid-16038370": {
    kind: "Clinical outcome",
    context: "The trial randomized 59 people to nafarelin or danazol. The authors compared endometriosis scores at days 90 and 180. A nonsignificant difference cannot establish equivalent symptom relief.",
  },
  "pmid-15699539": {
    kind: "Physiology",
    context: "Seven men ate a test meal under each condition. The reported 35.9% difference compares intake with saline at that meal. The experiment cannot establish longer-term weight change.",
  },
  "pmid-15177700": {
    kind: "Physiology",
    context: "Seven healthy young volunteers contributed overnight growth hormone measurements during hexarelin and placebo exposure. The experiment did not assess long-term growth.",
  },
  "pmid-15292323": {
    kind: "Biomarker",
    context: "Twelve adolescents continued growth hormone and 12 stopped. The six- and 12-month measurements describe standardized IGF-I levels. These scores do not measure height gained.",
  },
  "pmid-12195242": {
    kind: "Clinical outcome",
    context: "The abstract describes improvement in retinal disease without a participant count, a defined measure of improvement or a clear comparator. A response rate cannot be calculated.",
  },
  "pmid-9509075": {
    kind: "Physiology",
    context: "The reported peak growth hormone response before treatment applies to 11 people with macroprolactinomas. The study also included nine people with microprolactinomas and 13 healthy participants.",
  },
  "pmid-8772599": {
    kind: "Clinical outcome",
    context: "Of 110 children treated, 86 qualified for the efficacy analysis. The study tracked height velocity at six and 12 months within an open-label cohort without a parallel control group.",
  },
  "pmid-8558223": {
    kind: "Clinical outcome",
    context: "E1684 randomized 287 people after surgery for high-risk melanoma. This initial report describes relapse-free and overall survival after a median follow-up of 6.9 years. A median survival time cannot be read as a fixed-year survival rate.",
  },
  "pmid-8637402": {
    kind: "Physiology",
    context: "The phase 1 pilot measured skin reflectance in three volunteers. A change in two people at one week provides too little information to assess longer-term safety.",
  },
  "pmid-17147644": {
    kind: "Clinical outcome",
    context: "The medians of 98.5% and 60.8% refer to how much of the plantar ulcer area closed. They cannot tell us the proportion of patients whose ulcers healed completely.",
  },
  "pmid-1299794": {
    kind: "Clinical outcome",
    context: "Sixteen people spent five nights in the laboratory, including three study nights. Changes in the placebo group may explain the small differences in sleep recordings. Participants reported no subjective improvement.",
  },
  "pmid-3622582": {
    kind: "Clinical outcome",
    context: "This seven-night study included 14 people with chronic insomnia. Its observation period differs from the separate 16-person study. Neither study establishes lasting benefit.",
  },
};
