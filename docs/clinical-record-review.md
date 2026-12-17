# Clinical profile review · December 16, 2026

At 3dfcecd the 30 profiles awaiting review had 43 clinical claim links to 41 distinct sources. We checked 37 PubMed records and abstracts, two archived labels, an FDA approval letter and a journal safety report. PubMed metadata matched the catalog DOIs and returned no correction or retraction links for the reviewed papers. This was a review of the cited evidence. It does not establish that the literature search is exhaustive.

The first pass added trial charts to two profiles. A [deeper review](#deeper-review-of-16-profiles) added five more. The [follow-up review](#follow-up-on-the-eleven-profiles) added charts to five more profiles. The [six remaining profiles in that review](#six-additional-charts) received charts in that pass. The [clinical chart audit](#five-profiles-from-the-clinical-chart-audit) then covered the remaining five profiles that lead with clinical evidence. [Source notes](../src/lib/clinical-review.ts) describe the populations, endpoints and limitations on the profiles and in the uncharted section of `npm run --silent check:trials`. Each row here links to the specific source. Missing registration, phase or status means we could not confirm it. A status describes a registry record as of this review and does not establish the size of a published analysis.

## Chart decisions

- **LL-37** — [Full paper, Tables 2 and 4](https://pmc.ncbi.nlm.nih.gov/articles/PMC9298190/) and [EU results](https://www.clinicaltrialsregister.eu/ctr-search/trial/2018-000536-10/results). Phase IIb ended July 13, 2020. Of 149 randomized, 148 received treatment and 144 entered the full analysis. Each group had 13 closures among 46, 48 and 50 people respectively. Use the adjusted estimates of 26.5%, 24.7% and 25.3% with 90% intervals. Neither comparison was significant. Keep the post hoc subgroup out of the chart.
- **Human insulin** — [Anderson et al.](https://pubmed.ncbi.nlm.nih.gov/9000704/) already appeared on insulin lispro. Link the same crossover study to regular human insulin. The 1,008 participants contributed to two treatment periods. Rates of 6.4 and 7.2 episodes per 30 days include episodes without symptoms. The publication does not identify the comparator as Humulin R. Phase and registration remain unconfirmed.

## Registration and cohort checks

- [FGF21 analysis](https://pmc.ncbi.nlm.nih.gov/articles/PMC9291413/) identifies its parent trial in Methods. The trial enrolled 318 people and this analysis covered 46. The glucagon paper combines multiple experiments. Keep the linked enrollment separate.
- PMID 27150701 cites UMIN000004973. Its current status remains unconfirmed. [NCT00509925](https://clinicaltrials.gov/study/NCT00509925) lists termination despite a published crossover analysis.
- [Pelvic pain study](https://pmc.ncbi.nlm.nih.gov/articles/PMC4271794/) randomized 47. [NCT00229996](https://clinicaltrials.gov/study/NCT00229996) matches the design but lists estimated enrollment of 194. Treat it as a candidate until directly linked. [Histrelin follow-up](https://pmc.ncbi.nlm.nih.gov/articles/PMC4096830/) mentions NCT00779103 in a disclosure. That does not identify the retrospective cohort.
- The cetrorelix registry matches the arms and enrollment but cites the paper as background. Verify group denominators before charting. For tesamorelin, NCT00435136 resolves to [NCT00123253](https://clinicaltrials.gov/study/NCT00123253) and [NCT00608023](https://clinicaltrials.gov/study/NCT00608023) covers an extension. Avoid counting three primary cohorts.
- For CJC-1295, NCT00267527 concerns a different population. For MOTS-c use [Figure 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC7817689/) for the human observations. For kisspeptin use the [separate experiments](https://pmc.ncbi.nlm.nih.gov/articles/PMC3380939/) without summing their samples.

## Disposition of the 36 original profiles

| Status | Profiles | Reason |
|---|---|---|
| Published | LL-37, insulin | Two chart decisions above |
| Published | Setmelanotide, triptorelin | Separate cohorts and post hoc follow-up as described below |
| Duplicate publications | Semax, SHLP2, resistin, ganirelix | Preserve each attribution and reuse the publication context |
| Narrative evidence | Adiponectin, cosyntropin, FGF21, FGF23, follistatin, humanin, leptin, MOTS-c | Marker, test or endogenous measurement. A treatment chart requires a different study |
| Narrative evidence | BPC-157, histrelin, IGF-1, sermorelin | Uncontrolled observations, regulatory evidence or a marker in another intervention’s trial |
| Published after deeper review | Leuprolide, GHRP-2, GHRP-6, interferon alfa, kisspeptin-10 | Five outcomes with defined analysis groups and units |
| Chart for a distinct outcome or report | Cetrorelix, CJC-1295, hexarelin, HGH, Selank | The original limitations remain report-specific |
| Further evidence needed for charts | AOD-9604, DSIP, epitalon, GHK-Cu, melanotan II, nafarelin | See follow-up decisions below |

## Original source inventory

Semax, SHLP2, resistin and ganirelix share papers with the reviewed profiles. The [original extractions](clinical-drafts.json) document the published analyses. The sample column describes the publication unless otherwise specified.

| Profile | Source | Date | Registry | Phase | Registry status | Outcome or evidence scope | Sample | Decision |
|---|---|---|---|---|---|---|---|---|
| Leuprolide | [DailyMed](https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=00c486b0-bd7b-4898-834d-8c656e5e73cb&version=1478) | 2025-09-18 | — | — | — | Label indication, no trial endpoint | — | Regulatory record |
| Fibroblast growth factor 21 | [38631460](https://pubmed.ncbi.nlm.nih.gov/38631460/#abstract) | 2024-04-16 | [NCT04907721](https://clinicaltrials.gov/study/NCT04907721) | N/A | Completed | Plasma FGF21 after glucagon stimulation | Multiple experiments | Biomarker |
| Insulin | [DailyMed](https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=b519bd83-038c-4ec5-a231-a51ec5cc291f&version=33#section-1) | 2023-06-20 | — | — | — | Label indication, no trial endpoint | — | Regulatory record |
| Fibroblast growth factor 21 | [35723225](https://pubmed.ncbi.nlm.nih.gov/35723225/#abstract) | 2022-06-20 | [NCT01107717](https://clinicaltrials.gov/study/NCT01107717) | IV | Completed | Fasting FGF21 after combination therapy | 46 | Biomarker |
| LL-37 | [34687253](https://pubmed.ncbi.nlm.nih.gov/34687253/) | 2021-10-23 | 2018-000536-10 | IIb | Completed | Venous leg ulcer healing | 149 randomized, 144 analyzed | Chart |
| BPC-157 | [34324435](https://pubmed.ncbi.nlm.nih.gov/34324435/) | 2021-07 | Unknown | Unknown | Unknown | Knee pain by telephone follow-up | 16 reached, 12 alone | Clinical outcome |
| Fibroblast growth factor 23 | [33618074](https://pubmed.ncbi.nlm.nih.gov/33618074/#abstract) | 2021-02-20 | Unknown | Unknown | Unknown | Bone FGF23 after teriparatide | 11, six repeat biopsies | Biomarker |
| MOTS-c | [33473109](https://pubmed.ncbi.nlm.nih.gov/33473109/) | 2021-01-20 | Unknown | Unknown | Unknown | Endogenous MOTS-c after exercise | 10 | Biomarker |
| Setmelanotide | [33137293](https://pubmed.ncbi.nlm.nih.gov/33137293/) | 2020-10-30 | NCT02896192, NCT03287960 | III | Completed | Weight loss of at least 10% at about one year | 10 POMC, 11 LEPR | Chart |
| Selank | [32342318](https://pubmed.ncbi.nlm.nih.gov/32342318/) | 2020-04-27 | Unknown | Unknown | Unknown | Amygdala connectivity by MRI | 52 | Physiology |
| Semax | [32342318](https://pubmed.ncbi.nlm.nih.gov/32342318/) | 2020-04-27 | Unknown | Unknown | Unknown | Amygdala connectivity by MRI | 52 | Physiology |
| Humanin | [32271093](https://pubmed.ncbi.nlm.nih.gov/32271093/) | 2020-04-09 | Unknown | Unknown | Unknown | Muscle and plasma Humanin after exercise | 10 | Biomarker |
| SHLP2 | [32271093](https://pubmed.ncbi.nlm.nih.gov/32271093/) | 2020-04-09 | Unknown | Unknown | Unknown | Plasma SHLP2 after exercise | 10 | Biomarker |
| Cosyntropin | [30485501](https://pubmed.ncbi.nlm.nih.gov/30485501/#abstract) | 2019-01-09 | [NCT00973154](https://clinicaltrials.gov/study/NCT00973154) | III | Completed | Cortisol response in pneumonia, secondary analysis | 635 | Diagnostic test |
| Fibroblast growth factor 21 | [27212224](https://pubmed.ncbi.nlm.nih.gov/27212224/#abstract) | 2016-06 | Unknown | Unknown | Unknown | Serum FGF21 case report | 1 | Biomarker |
| Adiponectin | [27150701](https://pubmed.ncbi.nlm.nih.gov/27150701/#abstract) | 2016-05-30 | UMIN000004973 | Unknown | Unknown | Leptin to adiponectin ratio during insulin treatment | 32 | Biomarker |
| Leptin | [27150701](https://pubmed.ncbi.nlm.nih.gov/27150701/#abstract) | 2016-05-30 | UMIN000004973 | Unknown | Unknown | Leptin to adiponectin ratio during insulin treatment | 32 | Biomarker |
| Follistatin | [26652766](https://pubmed.ncbi.nlm.nih.gov/26652766/) | 2015-12-10 | Unknown | Unknown | Unknown | Hepatic follistatin release | Unconfirmed | Biomarker |
| Triptorelin | [26720025](https://pubmed.ncbi.nlm.nih.gov/26720025/) | 2015-12 | NCT00311636 | III | Completed | Menstrual resumption at five years, post hoc | 281 | Chart |
| Histrelin | [24433825](https://pubmed.ncbi.nlm.nih.gov/24433825/) | 2014-01-14 | Unknown | Unknown | Unknown | Menarche after implant removal | 30 in subgroup, 26 reached menarche, 24 with dates | Clinical outcome |
| IGF-1 | [24423324](https://pubmed.ncbi.nlm.nih.gov/24423324/#abstract) | 2014-01-13 | [NCT00600886](https://clinicaltrials.gov/study/NCT00600886) | III | Completed | Biochemical control, IGF-1 as marker | 358 | Biomarker |
| AOD-9604 | [jofem.org](https://jofem.org/index.php/jofem/article/view/157/194) | 2013-04-24 | Unknown | Unknown | Unknown | METAOD005 serum IGF-1 at 12 weeks | 300 randomized, 893 across six trials | Safety analysis |
| Adiponectin | [23512415](https://pubmed.ncbi.nlm.nih.gov/23512415/#abstract) | 2013-03-19 | Unknown | Unknown | Unknown | Serum adiponectin change | 29 | Biomarker |
| Kisspeptin-10 | [22956346](https://pubmed.ncbi.nlm.nih.gov/22956346/) | 2012-09-05 | Unknown | Unknown | Unknown | Luteinizing hormone response in women | 24 | Physiology |
| Kisspeptin-10 | [21632807](https://pubmed.ncbi.nlm.nih.gov/21632807/) | 2011-06-01 | Unknown | Unknown | Unknown | Luteinizing hormone response in men | 6 acute, 4 per infusion experiment | Chart |
| Leptin | [21593292](https://pubmed.ncbi.nlm.nih.gov/21593292/#abstract) | 2011-05-18 | [NCT00509925](https://clinicaltrials.gov/study/NCT00509925) | IV | Terminated | Leptin and resistin during insulin treatment | 23 | Biomarker |
| Resistin | [21593292](https://pubmed.ncbi.nlm.nih.gov/21593292/#abstract) | 2011-05-18 | [NCT00509925](https://clinicaltrials.gov/study/NCT00509925) | IV | Terminated | Leptin and resistin during insulin treatment | 23 | Biomarker |
| Leuprolide | [21300339](https://pubmed.ncbi.nlm.nih.gov/21300339/) | 2011-04 | Unknown | Unknown | Unknown | Pelvic pain over 48 weeks | 47 randomized, 24 completed | Chart |
| IGF-1 | [20554713](https://pubmed.ncbi.nlm.nih.gov/20554713/#abstract) | 2010-06-16 | See cohort checks | III | Unknown | Visceral fat area with tesamorelin | 806 | Biomarker |
| Selank | [18454096](https://pubmed.ncbi.nlm.nih.gov/18454096/#abstract) | 2008 | Unknown | Unknown | Unknown | Anxiety symptoms | 62 | Clinical outcome |
| IGF-1 | [17192294](https://pubmed.ncbi.nlm.nih.gov/17192294/) | 2006-12-27 | [NCT00571727](https://clinicaltrials.gov/study/NCT00571727) | II/III | Completed | Height velocity with recombinant IGF-I | 76 | Clinical outcome |
| GHK-Cu | [16847171](https://pubmed.ncbi.nlm.nih.gov/16847171/) | 2006-07 | Unknown | Unknown | Unknown | Time to resolution of redness | 13 completed | Clinical outcome |
| CJC-1295 | [16352683](https://pubmed.ncbi.nlm.nih.gov/16352683/#abstract) | 2005-12-13 | Unknown | Unknown | Unknown | Growth hormone and IGF-1 response | Unconfirmed | Physiology |
| IGF-1 | [16352683](https://pubmed.ncbi.nlm.nih.gov/16352683/#abstract) | 2005-12-13 | Unknown | Unknown | Unknown | Growth hormone and IGF-1 response | Unconfirmed | Physiology |
| IGF-1 | [FDA](https://www.accessdata.fda.gov/drugsatfda_docs/appletter/2005/021839ltr.pdf) | 2005-08-30 | — | — | — | Approval letter, no trial endpoint | — | Regulatory record |
| Cetrorelix | [16009165](https://pubmed.ncbi.nlm.nih.gov/16009165/) | 2005-07 | [NCT00298025](https://clinicaltrials.gov/study/NCT00298025) | IV | Completed | Premature LH surge | 185 | Clinical outcome |
| Ganirelix | [16009165](https://pubmed.ncbi.nlm.nih.gov/16009165/) | 2005-07 | [NCT00298025](https://clinicaltrials.gov/study/NCT00298025) | IV | Completed | Premature LH surge | 185 | Clinical outcome |
| Nafarelin | [16038370](https://pubmed.ncbi.nlm.nih.gov/16038370/) | 2005-07 | Unknown | Unknown | Unknown | Endometriosis symptom severity and laparoscopy scores | 59 | Clinical outcome |
| GHRP-2 | [15699539](https://pubmed.ncbi.nlm.nih.gov/15699539/) | 2005-02 | Unknown | Unknown | Unknown | Test meal intake | 7 | Chart |
| Hexarelin | [15177700](https://pubmed.ncbi.nlm.nih.gov/15177700/) | 2004-08 | Unknown | Unknown | Unknown | Overnight growth hormone response | 7 | Physiology |
| Human growth hormone | [15292323](https://pubmed.ncbi.nlm.nih.gov/15292323/) | 2004-08 | Unknown | Unknown | Unknown | Serum IGF-I after growth hormone cessation | 24 | Biomarker |
| Epitalon | [12195242](https://pubmed.ncbi.nlm.nih.gov/12195242/) | 2002-08 | Unknown | Unknown | Unknown | Retinal lesions, improvement undefined | Unconfirmed | Clinical outcome |
| GHRP-6 | [9509075](https://pubmed.ncbi.nlm.nih.gov/9509075/) | 1998-01 | Unknown | Unknown | Unknown | Two-hour growth hormone response | 11 of 33 | Chart |
| Sermorelin | [8772599](https://pubmed.ncbi.nlm.nih.gov/8772599/#abstract) | 1996-03 | Unknown | Unknown | Unknown | Height velocity | 86 eligible of 110 | Clinical outcome |
| Interferon alfa | [8558223](https://pubmed.ncbi.nlm.nih.gov/8558223/) | 1996-01 | Unknown | Unknown | Unknown | Relapse-free and overall survival | 287 | Chart |
| Melanotan II | [8637402](https://pubmed.ncbi.nlm.nih.gov/8637402/) | 1996 | Unknown | I | Unknown | Pigmentation by reflectance | 3 | Physiology |
| GHK-Cu | [17147644](https://pubmed.ncbi.nlm.nih.gov/17147644/) | 1994-10 | Unknown | Unknown | Unknown | Plantar ulcer area closure | Unconfirmed | Clinical outcome |
| DSIP | [1299794](https://pubmed.ncbi.nlm.nih.gov/1299794/#abstract) | 1992 | Unknown | Unknown | Unknown | Sleep efficiency and latency | 16 | Clinical outcome |
| DSIP | [3622582](https://pubmed.ncbi.nlm.nih.gov/3622582/#abstract) | 1987 | Unknown | Unknown | Unknown | Nighttime sleep | 14 | Clinical outcome |

## Publication of the two earlier drafts

- **Setmelanotide** — [POMC](https://clinicaltrials.gov/study/NCT02896192#results) and [LEPR](https://clinicaltrials.gov/study/NCT03287960#results) each enrolled 15. Their week 52 primary outcomes use the pivotal cohorts of 10 and 11. The [paper](https://pubmed.ncbi.nlm.nih.gov/33137293/) reports 8/10 and 5/11 as 80% and 45%. The registry gives 45.5% for LEPR. The endpoint counts participants reaching a threshold. Keep it separate from mean percentage weight change and from the withdrawal comparisons.
- **PROMISE-GIM6** — [NCT00311636](https://clinicaltrials.gov/study/NCT00311636) estimated 280 participants. The [follow-up paper](https://pubmed.ncbi.nlm.nih.gov/26720025/) reports 281 randomized. The five-year estimates concern a post hoc endpoint. Report both unadjusted and age-adjusted hazard ratios and distinguish menstrual resumption from pregnancy.

## Deeper review of 16 profiles

We rechecked 19 PubMed reports and the AOD-9604 journal report on December 16, 2026. The PubMed check found no DOI mismatches or linked corrections or retractions. For the initial reports we used the full texts of the leuprolide, GHRP-2, male kisspeptin and AOD-9604 studies and the indexed abstracts for the other 16. We also reviewed the full E1684 follow-up. Registry searches used intervention and condition or endpoint terms. Unconfirmed links stay unknown. The inventory counts published analyses separately from enrollment.

### Five chart extractions

| Study | Chart data | Interpretation and source |
|---|---|---|
| Leuprolide | Week 48 changes of −3.56 and −2.53 points on the 0–10 scale | [Table 3, NRS](https://pmc.ncbi.nlm.nih.gov/articles/PMC4271794/#T3) gives 10 and 14 observations at week 48. The mixed-model comparison across visits gave P = 0.85. The table also contains another pain scale. |
| GHRP-2 | 136.0 and 101.3 kJ/kg | [Abstract and results](https://pmc.ncbi.nlm.nih.gov/articles/PMC2824650/#S7) give paired measurements for seven men. Use abstract precision. Do not compute the published 35.9% from the ratio of means. |
| GHRP-6 | Two-hour areas of 500, 1100 and 390 mU·min/L | [Results](https://pubmed.ncbi.nlm.nih.gov/9509075/#abstract) give the integrated responses for GHRP-6, combined stimulation and GHRH in 11 people before treatment. Exclude the other 22 and all repeat tests after treatment. The 8 mU/L peak is a separate measure. |
| Kisspeptin-10 | Baseline 4.1 and peak 12.4 IU/L | [Abstract and Figure 1A](https://pmc.ncbi.nlm.nih.gov/articles/PMC3380939/#F1) describe six men at the condition with maximal stimulation. The [study in women](https://pubmed.ncbi.nlm.nih.gov/22956346/) reports one-hour integrated responses by hormonal context. Keep it separate. |
| Interferon alfa | Initial median relapse-free survival of 1.7 and 1.0 years | [Original abstract](https://pubmed.ncbi.nlm.nih.gov/8558223/) uses rounded values. The [follow-up](https://pmc.ncbi.nlm.nih.gov/articles/PMC7428054/) gives 1.72 and 0.98 years in the introduction and lists 286 in Table 2 versus 287 randomized. Figures 1A and 3A distinguish recurrence-free from overall survival. Avoid pooled E1690 estimates. |

### Eleven profiles flagged in the first deeper review

The source-specific notes also appear in the profiles and the uncharted rows of the coverage report. A missing value indicates a limit of the material reviewed.

| Profile | What needs verification |
|---|---|
| AOD-9604 | [Table 1](https://www.jofem.org/tables/jem157wt.htm#outT1) omits analyzed group sizes and prints mmol/L. Confirm units before using these values. [METAOD006](https://jofem.org/index.php/jofem/article/view/157/194) uses nmol/L and reports overall changes for another study with 534 enrolled and 502 randomized. |
| Cetrorelix | [NCT00298025](https://clinicaltrials.gov/study/NCT00298025) matches the population, endpoint and total but has no results. Obtain the numbers assessed in each group on trigger day. Retain the shared attribution to ganirelix. |
| CJC-1295 | Obtain separate arm sizes and placebo changes for the 28- and 49-day trials. [NCT00267527](https://clinicaltrials.gov/study/NCT00267527) concerns a different population. |
| DSIP | Recover sleep efficiency and latency by night and condition. The seven-night report and five-night parallel study have different baselines. |
| Epitalon | Identify the denominator, retinal outcome, follow-up and control underlying the reported response percentage. |
| GHK-Cu | Verify plantar ulcer follow-up and arm sizes. For laser resurfacing, distinguish time to redness resolution from satisfaction at 12 weeks. |
| Hexarelin | Obtain full-night hormone estimates for each condition. First-half sleep measures use a different interval. |
| HGH | Confirm continued-treatment IGF-I Z scores and visit counts. The cessation series alone cannot quantify a between-group change. |
| Melanotan II | Check whether separate saline-period reflectance measurements exist. The alternating exposures involved just three men. |
| Nafarelin | Obtain the mean score changes and numbers assessed by group and visit for the Taiwanese study. [NCT03991520](https://clinicaltrials.gov/study/NCT03991520) studies anakinra. |
| Selank | Obtain arm-specific anxiety ratings at a defined visit. The separate imaging study in healthy volunteers measures connectivity. |

## Follow-up on the eleven profiles

On December 16, 2026 we checked 14 original reports on 11 profiles against related publications, registry records, an FDA review of each of AOD-9604 and CJC-1295 and systematic review tables. Four additional PubMed reports and a second endpoint from the CJC-1295 paper support charts. The original missing values remain unplotted. Follow-up links and the limits of each comparison appear under Source context and in the trial coverage report.

### Five additional chart decisions

| Profile | Source and extraction | Interpretation |
|---|---|---|
| Cetrorelix | [Lee 2007, abstract](https://pubmed.ncbi.nlm.nih.gov/18054932/) reports 6/31 versus 13/30 premature LH surges. Dividing once gives 19.4% and 43.3%. The printed 43.4% differs by 0.1 percentage point. | This comparator received stimulation without cetrorelix. In the original Wilcox comparison with ganirelix, [Venetis, supplementary Table SII](https://pmc.ncbi.nlm.nih.gov/articles/PMC10152179/#sup1) lists 185 (87/89). The group counts total 176. Neither this table nor the registry establishes both trigger-day denominators. |
| CJC-1295 | [Teichman](https://pubmed.ncbi.nlm.nih.gov/16352683/) reports two trials. The [FDA briefing](https://www.fda.gov/media/183819/download#page=37), printed pages 33–34 and 36–37, identifies 35 active and 7 placebo participants in study 1 and 20 and 4 in study 2. | Only study 1 contributes the reported adverse event rates of 33/35 and 2/7. The FDA review supplies these figures. The hormone claim is separate and IGF-1 remains a marker. [Sackmann-Sala](https://pmc.ncbi.nlm.nih.gov/articles/PMC2787983/) analyzed a subset of another study. |
| Hexarelin | [Loche 1997, abstract](https://pubmed.ncbi.nlm.nih.gov/9156035/) reports four sessions in eight men. Peak GH averaged 61.2 μg/L during sleep and 58.2 μg/L in the morning after hexarelin. | The peak comparison was nonsignificant. Integrated response over two hours differed. Neither value replaces the missing full-night means in the separate seven-person report. |
| HGH | [Drake 2003, abstract](https://pubmed.ncbi.nlm.nih.gov/12679453/) reports median whole-body bone mineral changes at 12 months of 6.0% and 2.4% in a randomized study of 24 adolescents. | The between-group P value was 0.074. The paper supplies interquartile ranges. Do not combine participants with the Carroll cohort or infer continuation-group IGF-I Z scores. |
| Selank | [Medvedev 2015](https://pubmed.ncbi.nlm.nih.gov/26356395/), [Russian full text](https://doi.org/10.17116/jnevro20151156133-40), printed pages 34–35. Randomized open study of 70 adults. Response required at least a 50% reduction in total score. | The reported day 14 rates were 40% with Selank plus phenazepam and 23% with phenazepam alone (P = 0.14). Only 20 continued Selank afterward. Keep day 21 subgroups, the medazepam comparison and imaging results separate. |

### Six profiles awaiting charts after the follow-up

| Profile | Verified information | Remaining limitation |
|---|---|---|
| AOD-9604 | [FDA briefing p. 35](https://www.fda.gov/media/183584/download#page=39) confirms 50 per group in METAOD005. For METAOD006, [Table 2](https://www.jofem.org/tables/jem157wt.htm#outT2) reports 18 people with serious adverse events across 502 participants. The new claim gives each count and denominator. | Assignment counts cannot establish paired IGF-1 samples. Table 1 units remain unresolved. The METAOD006 safety counts describe a different study. |
| DSIP | [Monti 1987](https://pubmed.ncbi.nlm.nih.gov/3583493/) identifies baseline sleep differences in a four-night crossover. [A separate report](https://pubmed.ncbi.nlm.nih.gov/3792404/) describes 18 people grouped by age. | Neither provides the original five- or seven-night numerical series. Participant overlap is unclear. |
| Epitalon | [Jain, section 6.4](https://pmc.ncbi.nlm.nih.gov/articles/PMC13664938/#sec6dot4-ijms-27-08922) reports 162 treated patients and 46 conventional-care controls and lists retinal measurements. These details come from a secondary review. | [The indexed abstract](https://pubmed.ncbi.nlm.nih.gov/12195242/) does not define the unit behind the 90% figure. Do not convert eyes to patients or infer a control response rate. |
| GHK-Cu | [NCT07437586](https://clinicaltrials.gov/study/NCT07437586) concerns acute wounds and [NCT05932732](https://clinicaltrials.gov/study/NCT05932732) concerns a facial treatment. Neither had posted results. [Bishop](https://pubmed.ncbi.nlm.nih.gov/1495150/) studied venous stasis ulcers. | These records cannot supply the plantar ulcer assessment time and counts or laser resurfacing redness estimates. |
| Melanotan II | [NCT07437560](https://clinicaltrials.gov/study/NCT07437560) uses a 24-week vitiligo score alongside phototherapy. No posted results. [The separate pigmentation study](https://pubmed.ncbi.nlm.nih.gov/9113347/) involves melanotan I. | Neither supplies the original pilot’s missing saline-period reflectance data. |
| Nafarelin | [Cochrane, Cheng 2005](https://pmc.ncbi.nlm.nih.gov/articles/PMC10283345/#CD014788-tblf-0012) confirms 22/29 and 19/30 eligible for efficacy evaluation. Analysis 4.1 reports a six-month risk ratio of 1.10 (95% CI 0.67–1.81) for complete resolution of pelvic tenderness, with very low certainty. | A relative estimate for tenderness cannot supply both groups’ total symptom scores or laparoscopy scores at each visit. |

## Six additional charts

That pass brought coverage to 65 studies across 63 profiles. These six charts address specific outcomes. The limitations above still apply to other endpoints and papers.

| Profile | Chart and evidence | Interpretation |
|---|---|---|
| AOD-9604 | [Stier, METAOD006](https://doi.org/10.4021/jem157w), [Table 2](https://www.jofem.org/tables/jem157wt.htm#outT2). In ascending dose order, 3/127, 1/125 and 6/125 participants reported serious adverse events, compared with 8/125 on placebo. | Count each participant once. Attribution and relative safety remain uncertain. The phase IIb designation comes from the article. |
| DSIP | [Schneider-Helmert](https://pubmed.ncbi.nlm.nih.gov/3622582/), [FDA review, p. 26](https://www.fda.gov/media/193344/download#page=26). Mean sleep onset took 58.4, 38.9 and 27.6 minutes at baseline and on nights one and seven of treatment. | All three observations come from the same 14 people. Healthy external controls cannot establish what would have happened to people with insomnia on placebo. |
| Epitalon | [Ivko](https://pubmed.ncbi.nlm.nih.gov/33280326/), [FDA review, pp. 26–27](https://www.fda.gov/media/193345/download#page=26). Urinary 6-sulfatoxymelatonin rose to 1.7 times the AEDG group's own baseline after 20 days. | The review cites the English report in 2021. We index the 2020 Russian publication and count the study once. Of 75 women, 35 formed a reference group and 40 entered randomization. Neither source supplies a precise placebo ratio. Sleep and retinal outcomes were outside the study. |
| GHK-Cu | [Mulder, abstract](https://pubmed.ncbi.nlm.nih.gov/17147644/). Median plantar ulcer area closure was 98.5% with gel and 60.8% with vehicle. | Display the reported medians with an explicit warning about unavailable participant numbers and timing. Do not infer a healing rate, a patient count or a time to closure. |
| Melanotan II | [Wessells, abstract](https://pubmed.ncbi.nlm.nih.gov/9679884/). Ten men participated in both crossover periods. Mean duration above 80% penile tip rigidity was 38 versus 3 minutes in six hours. | Keep this physiological endpoint separate from the pigmentation pilot. |
| Nafarelin | [Hornstein, abstract](https://pubmed.ncbi.nlm.nih.gov/9389816/). After surgery, 15/49 and 25/44 required alternative treatment (31% versus 57%). | Counts cover 93 of 109 women. The six-month treatment period does not define the observation window. This placebo comparison is separate from the danazol trial. |

## Five profiles from the clinical chart audit

After this pass the audit counted 70 charted papers across 68 profiles. No profile that leads with clinical evidence remains uncharted. Eleven profiles with clinical claims still needed a separate review of their measurements. Another 46 have no clinical claim. These totals describe catalog coverage, not the strength of evidence.

| Profile | Primary source and chart | Interpretation |
|---|---|---|
| Sermorelin | [Thorner 1996](https://pubmed.ncbi.nlm.nih.gov/8772599/#abstract) reports mean height velocities of 4.1, 8.0 and 7.2 cm/year at baseline, six months and twelve months. | Of 110 children treated, 86 qualified for efficacy analysis. The paper reports annualized rates. The open-label cohort had no parallel control group. |
| IGF-1 | [Chernausek 2007](https://pubmed.ncbi.nlm.nih.gov/17192294/#abstract) reports mean height velocity of 2.8 cm/year before treatment and 8.0 during year one. [NCT00571727](https://clinicaltrials.gov/study/NCT00571727) links the paper and lists phase 2/3. | Use the paper’s 76 children. The broader registry enrolled 92. These children had severe IGF-I deficiency due to growth hormone insensitivity, a different population from the sermorelin study. |
| Histrelin | [Fisher 2014, results](https://pmc.ncbi.nlm.nih.gov/articles/PMC4096830/#S8) identifies 30 girls with central precocious puberty. At follow-up, 26 had reached menarche and four had yet to do so. | The full text clarifies the abstract. Only 24 had a known month and year for the average of 12.75 months. The chart shows status in one subgroup with variable follow-up. |
| Ganirelix | [Lambalk 2006](https://pubmed.ncbi.nlm.nih.gov/16361296/#abstract) reports premature LH rises in 4/103 and 28/100 women assigned to ganirelix and placebo. | The full-cycle analysis includes one and six rises before treatment, respectively. The [cetrorelix comparison](https://pubmed.ncbi.nlm.nih.gov/16009165/) still lacks verified trigger-day denominators. |
| Cosyntropin | [Abu-Ahmad 2019](https://pubmed.ncbi.nlm.nih.gov/30256074/#abstract) reports mean serum cortisol of 21.33 and 21.08 μg/dL at 30 minutes in morning and afternoon tests in the same 13 volunteers (P = 0.782). | These are final concentrations. Changes from baseline differed. The separate [pneumonia analysis](https://pubmed.ncbi.nlm.nih.gov/30485501/) tested whether cortisol predicted response to prednisone. |

## Eleven profiles that lead with structural information

After this review all 79 profiles with clinical claims have a chart. The clinical directory links to 70 trial pages and 11 profile charts. The latter draw on nine publications. Three measurements come from one crossover study. The trial index continues to list interventions separately. A chart alone gives no indication of clinical effectiveness or regulatory status.

| Profile | Primary source | Scope of the chart |
|---|---|---|
| Adiponectin, leptin and resistin | [Zachariah, Table 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC3120205/#T2) | The same 23 people used NPH and detemir for 16 weeks each. Fasting means in ng/mL were 13,650.2 and 13,680.4 for adiponectin, 10.83 and 9.45 for leptin, and 9.46 and 11.83 for resistin. The [ratio study](https://pubmed.ncbi.nlm.nih.gov/27150701/) and [aspart comparison](https://pubmed.ncbi.nlm.nih.gov/23512415/) concern different cohorts. |
| FGF21 | [Samms, Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC9291413/#T1) | Total fasting FGF21 at baseline and three years in 21 conventional and 25 triple therapy participants. Keep bioactive FGF21, [glucagon stimulation](https://pubmed.ncbi.nlm.nih.gov/38631460/) and the [case report](https://pubmed.ncbi.nlm.nih.gov/27212224/) separate. |
| FGF23 | [Baroncelli, Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC10965647/#Tab1) | Mean intact plasma FGF23 in four healthy developmental groups totaling 282 people. The [biopsy study](https://pubmed.ncbi.nlm.nih.gov/33618074/) measured expression in bone. |
| Follistatin | [Ayaz, Table 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC11788494/#jcsm13692-tbl-0003) | Baseline and 12 weeks in older adults, 31 completers per group. The [liver secretion study](https://pubmed.ncbi.nlm.nih.gov/26652766/) addresses a different question. |
| MOTS-c | [Reynolds, Figure 1d and results](https://pmc.ncbi.nlm.nih.gov/articles/PMC7817689/#Fig1) | Ten men contributed serum measurements. The ratios of 1.6 and 1.5 use pre-exercise values as the reference. Exclude muscle results and mouse experiments. |
| Humanin | [Cai, abstract](https://pubmed.ncbi.nlm.nih.gov/34525397/) | Admission measurements in three groups totaling 327 inpatients. No causal inference. The [exercise study](https://pmc.ncbi.nlm.nih.gov/articles/PMC7717117/) measured both Humanin and SHLP2 in ten men. |
| SHLP2 | [Xiao, Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC5706922/#T1) | Median serum concentrations in 100 cases and 100 controls selected by biopsy result. These selected groups cannot establish population screening performance. |
| BPC-157 | [Lee and Padgett, abstract](https://pubmed.ncbi.nlm.nih.gov/34324435/) | Of 17 records, 16 people responded. Four received combination treatment. The remaining 12 reported improvement (11) or no improvement (1) in a retrospective survey without a control group. |
| Semax | [Ivanikov, abstract](https://pubmed.ncbi.nlm.nih.gov/12459874/) | Reported day-14 ulcer healing percentages for combination treatment and controls. Group sizes and allocation are unavailable. This finding cannot establish an independent effect of Semax or explain the separate [MRI findings](https://pubmed.ncbi.nlm.nih.gov/32342318/). |

## Review of the 46 profiles without clinical claims

The [human evidence review](human-evidence-review.md) records 36 new charts, six text findings and four unresolved profiles.
