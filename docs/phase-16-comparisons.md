# Phase 16 comparison audit

Run `npm run --silent audit:comparisons` to produce a JSON inventory from the indexable pairs. The baseline is merge 2a291af. The audit counts exact matches in the evidence prose, excluding headings, claim labels, links, tables and standard disclaimers. A block contains either the dedicated answer or the ordered source excerpts and any accompanying identity details.

| Measure | Baseline | Batch 1 | Batch 39 |
| --- | ---: | ---: | ---: |
| Indexable pairs | 797 | 797 | 797 |
| Distinct search descriptions | 797 | 797 | 797 |
| Dedicated answers | 74 | 84 | 797 |
| Distinct evidence blocks | 750 | 797 | 797 |
| Pages where every evidence paragraph occurs elsewhere | 718 | 708 | 0 |
| Metabolic pairs with separate excerpts | 258 | 248 | 0 |

## Batch 1 changes

Two insulin pump records shared one crossover study. Two basal insulin records shared DEVOTE. Ganirelix and cetrorelix shared an ovarian stimulation trial. The shared results belong on both records. The comparison pages that use these excerpts now link to a separate identity claim for each of the six compounds. This adds context to 101 pages without changing the clinical findings.

Ten metabolic comparisons now address a question about the specific pair. Five cover cardiovascular trial populations and outcomes across REWIND, LEADER, EXSCEL and ELIXA. Five cover weight studies of cagrilintide, mazdutide, retatrutide and survodutide. Each answer links to both existing claims. No passage checks or scientific review dates changed.

## How to use the inventory

The allParagraphsReused list flags candidates for editorial review. A unique combination can still repeat familiar material. Conversely, reusing a precise trial finding can be appropriate. Check for a question the two sources can jointly answer before adding prose. After Batch 1, the largest groups with separate excerpts were metabolic (248), growth hormone family (141) and endocrine (100).

The audit measures text reuse and says nothing about Google's chosen canonical or indexing status. Before removing a page from the sitemap, inspect the URL in Search Console and examine its queries alongside those of the nearest comparison. This pass leaves all routes, canonicals and indexing directives intact.

## Batch 2, December 14, 2026

Starting from merge 45fa77c, six metabolic and six growth hormone family comparisons gained dedicated answers. Each came from the previous audit's list of pages where every evidence paragraph occurred elsewhere.

The metabolic answers distinguish study populations, active comparators, weight change, HbA1c and cardiovascular events. The liraglutide and semaglutide comparison separates the albumin binding experiment from the clinical outcome in LEADER. The growth hormone family answers cover differences such as height velocity versus serum IGF-I and progression-free survival versus time to tumor progression.

The audit now counts 96 dedicated answers and 696 pages with entirely reused evidence paragraphs. All 797 evidence blocks and descriptions remain distinct. Separate excerpts remain on 242 metabolic and 135 growth hormone family pages. These counts describe editorial coverage. No search ranking data entered the selection.

## Batch 3, December 14, 2026

Starting from merge c460ac9, six endocrine and six reproductive comparisons gained dedicated answers. All twelve appeared in the previous audit's list of pages with entirely reused evidence paragraphs.

The endocrine comparisons distinguish hormone measurements from fracture outcomes and explain how precursor positions relate to mature hormone numbering. The reproductive comparisons distinguish symptom scores, premature hormone surges, menarche, menstrual resumption and ovarian failure.

The audit counts 108 dedicated answers and 684 pages with entirely reused evidence paragraphs. All 797 evidence blocks and descriptions remain distinct. Separate excerpts remain on 94 endocrine and 66 reproductive pages.

## Batch 4, December 14, 2026

Starting from merge 57869a6, six growth factor and six hematopoietic comparisons gained dedicated answers. All twelve appeared in the previous audit's list of pages with entirely reused evidence paragraphs.

The growth factor answers distinguish precursor coordinates from chain length and identify the receptors, tissues and cell populations named in each record. The hematopoietic answers distinguish protein modifications, blood cell lineages and developmental stages. These comparisons use existing source claims and make no clinical efficacy rankings.

The audit counts 120 dedicated answers and 672 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 53 growth factor and 20 hematopoietic pages.

## Batch 5, December 14, 2026

Starting from merge 8d80343, six insulin analog comparisons and six other metabolic comparisons gained dedicated answers. All twelve appeared in the previous audit's list of pages with entirely reused evidence paragraphs.

The insulin answers distinguish chain substitutions, study populations and event counts. The other metabolic answers explain how to interpret different percentage measures, trial comparators and the limits of animal evidence for human outcomes.

The audit counts 132 dedicated answers and 660 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 230 of the 276 metabolic pages.

## Batch 6, December 14, 2026

Starting from merge 2ccf214, twelve comparisons in the named peptide class gained dedicated answers. All twelve appeared in the previous audit's list of pages with entirely reused evidence paragraphs.

The answers distinguish sleep and anxiety measures from imaging findings, cell survival from organism lifespan, and fibroblast observations from clinical wound outcomes. The TB-500 and thymosin alpha-1 comparison identifies which molecule the sepsis trial evaluated.

The audit counts 144 dedicated answers and 648 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 45 of the 66 named peptide pages in the comparison directory.

## Batch 7, December 14, 2026

Starting from merge 4bc9d92, twelve growth hormone family comparisons gained dedicated answers. All twelve appeared in the previous audit's list of pages with entirely reused evidence paragraphs.

The answers distinguish hormone concentrations from height velocity, food intake, visceral fat area and postoperative recovery. The IGF-1 DES identity comparison uses the preclinical sequencing claim for the missing N-terminal segment and leaves the total residue count unknown.

The audit counts 156 dedicated answers and 636 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 123 of 153 growth hormone family comparison pages.

## Batch 8, December 14, 2026

Starting from merge db82b0a, twelve metabolic comparisons gained dedicated answers. All twelve appeared in the previous audit's list of pages with entirely reused evidence paragraphs.

The answers distinguish glucose uptake in cells, glucose tolerance in mice and glucose recovery in adults with type 1 diabetes. They also explain how precursor coordinates and separate chains affect residue counts.

The audit counts 168 dedicated answers and 624 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 218 of 276 metabolic comparison pages.

## Batch 9, December 14, 2026

Starting from merge 3476457, twelve comparisons gained dedicated answers. All 15 pairs across ferritins, globins and antioxidant enzymes now have dedicated answers. Four additional comparisons cover lipid transport alongside metabolic signaling.

Nine of the twelve pages previously reused every evidence paragraph. The other three already had at least one unique excerpt but lacked an answer connecting the two records. The audit counts 180 dedicated answers and 615 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct.

## Batch 10, December 14, 2026

Starting from merge 5f93493, six endocrine and six reproductive comparisons gained dedicated answers. All twelve previously reused every evidence paragraph. The new answers distinguish hormone secretion from transport, explain receptor signaling and show how to count separate chains within a precursor.

The audit counts 192 dedicated answers and 603 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 88 endocrine and 60 reproductive pages.

## Batch 11, December 14, 2026

Starting from merge 7bb9c46, twelve metabolic comparisons gained dedicated answers. All twelve previously reused every evidence paragraph. The new answers explain how to read cardiovascular hazard ratios, percentage-point differences, HbA1c levels and relative weight changes across trials with different comparators.

The audit counts 204 dedicated answers and 591 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 202 of 276 metabolic pages.

## Batch 12, December 14, 2026

Starting from merge d889e07, twelve endocrine comparisons gained dedicated answers. All twelve previously reused every evidence paragraph. The answers explain how the gastrointestinal and endocrine studies counted responders, measured changes in weekly support volume and distinguished hormone measurements from clinical outcomes.

The audit counts 216 dedicated answers and 579 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 76 of 105 endocrine pages.

## Batch 13, December 14, 2026

Starting from merge 792e4e4, twelve named peptide comparisons gained dedicated answers. All twelve previously reused every evidence paragraph. The answers distinguish exercise observations from treatment effects, telomere changes from lifespan and cell culture findings from patient wound outcomes.

The audit counts 228 dedicated answers and 567 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 33 of 66 named peptide comparison pages.

## Batch 14, December 14, 2026

Starting from merge 1429781, fourteen comparisons gained dedicated answers. All 28 pairs among glucagon, human insulin and six insulin analogs now have dedicated answers. The new answers distinguish how often hypoglycemia occurred from how quickly glucose recovered and identify which studies measured longer-term outcomes.

The audit counts 242 dedicated answers and 553 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 188 of 276 metabolic pages.

## Batch 15, December 14, 2026

Starting from merge dc64848, nineteen comparisons gained dedicated answers. All 28 pairs among BDNF, NGF, neurotrophin-3, neurotrophin-4, FGF1, FGF2, PlGF and VEGF-B now have dedicated answers. The answers distinguish receptor binding from cell responses and explain how protein forms and chain boundaries affect residue counts.

The audit counts 261 dedicated answers and 534 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 34 of 66 growth factor pages.

## Batch 16, December 14, 2026

Starting from merge 966eddd, seventeen comparisons gained dedicated answers. All growth factor comparisons involving becaplermin or EGF now have dedicated answers. The new answers distinguish ulcer closure from recovery of sensation and explain why a lower incidence of severe oral mucositis and a higher rate of complete healing each favor the respective study treatment.

The audit counts 278 dedicated answers and 517 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 17 of 66 growth factor pages.

## Batch 17, December 14, 2026

Starting from merge 02234d2, seventeen comparisons involving follistatin or palifermin gained dedicated answers. All 66 growth factor comparisons now have dedicated answers. The new answers distinguish liver secretion during exercise from the effects of administering a protein and explain what the incidence of severe oral mucositis can tell readers about recovery.

The audit counts 295 dedicated answers and 500 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct.

The selected list on /compare now shows one example per represented molecular class. The full directory retains all 797 links. This reduced the local production response from 451,532 to 318,214 bytes and kept it within the existing 450,000 byte limit. Class pages retain their full selections.

## Batch 18, December 14, 2026

Starting from merge 3e9ffbb, twenty comparisons gained dedicated answers. All 28 hematopoietic comparisons now have dedicated answers. The new answers explain the different control groups in anemia and chemotherapy trials, distinguish febrile neutropenia from hospitalization for it and identify which blood cell populations each protein record describes.

The audit counts 315 dedicated answers and 480 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct.

## Batch 19, December 14, 2026

Starting from merge 772df8a, twenty-seven comparisons gained dedicated answers. All 36 pairs among cetrorelix, ganirelix, goserelin, histrelin, kisspeptin-10, leuprolide, nafarelin, oxytocin and triptorelin now have dedicated answers. The new answers distinguish hormone responses from menstrual recovery and pregnancy, and explain how the postpartum trial counted bleeding and additional medication use.

The audit counts 342 dedicated answers and 453 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 33 of 78 reproductive comparison pages.

## Batch 20, December 14, 2026

Starting from merge 6f45827, thirty-three comparisons involving AMH, prolactin, relaxin-1 or SHBG gained dedicated answers. All 78 reproductive comparisons now have dedicated answers. The new answers explain how to count separate chains, distinguish protein binding capacity from measurements in blood and identify the outcomes researchers used to assess ovarian function.

The audit counts 375 dedicated answers and 420 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct.

## Batch 21, December 14, 2026

Starting from merge b66415a, twenty-six comparisons gained dedicated answers. All 45 indexable pairs involving semaglutide or tirzepatide now have dedicated answers. The audit counts 401 dedicated answers and 394 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 162 of 276 metabolic pages.

Three comparisons now cite the same randomized trial on both compound records. The December 14 checks covered the study abstracts and the reported 52-week HbA1c outcomes.

| Trial | Direct comparison | Interpretation |
| --- | --- | --- |
| [SUSTAIN 11](https://pubmed.ncbi.nlm.nih.gov/35546450/#abstract) | Semaglutide and insulin aspart | Both groups continued glargine and metformin. |
| [SURPASS-3](https://pubmed.ncbi.nlm.nih.gov/34370970/#abstract) | Tirzepatide and insulin degludec | The range covers three tirzepatide group means. |
| [SURPASS-6](https://pubmed.ncbi.nlm.nih.gov/37786396/#abstract) | Tirzepatide and insulin lispro | The primary comparison pooled tirzepatide groups. Participants continued glargine. |

## Batch 22, December 14, 2026

Starting from merge 25d5d63, thirty-four comparisons gained dedicated answers. All 45 indexable pairs involving retatrutide or cagrilintide now have dedicated answers. The audit counts 435 dedicated answers and 360 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 128 of 276 metabolic pages.

Two phase 2 abstract checks supplied direct comparisons. The [cagrilintide study](https://pubmed.ncbi.nlm.nih.gov/34798060/#abstract) reported weight change at 26 weeks against liraglutide under an adherence assumption. The revised dulaglutide comparison uses the [retatrutide diabetes study](https://pubmed.ncbi.nlm.nih.gov/37385280/#abstract) for HbA1c at 24 weeks. The separate retatrutide weight study remains available on the compound page.

## Batch 23, December 14, 2026

Starting from merge 100ae3c, thirty-one comparisons gained dedicated answers. All 45 indexable pairs involving mazdutide or survodutide now have dedicated answers. The audit counts 466 dedicated answers and 329 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 97 of 276 metabolic pages.

Two revised comparisons cite phase 2 abstracts on both compound records. The [mazdutide trial](https://pubmed.ncbi.nlm.nih.gov/37943529/#abstract) included open-label dulaglutide at 20 weeks. The reported HbA1c significance tests used placebo as the comparator. The [survodutide trial](https://pubmed.ncbi.nlm.nih.gov/38095657/#abstract) included open-label semaglutide and measured HbA1c at 16 weeks. Similar mean changes alone cannot establish equivalence.

## Batch 24, December 14, 2026

Starting from merge 2fd5b71, twenty-six comparisons gained dedicated answers. All 45 indexable pairs involving dulaglutide or liraglutide now have dedicated answers. The audit counts 492 dedicated answers and 303 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 71 of 276 metabolic pages.

Five abstract checks informed seven comparisons, including revisions to dulaglutide versus liraglutide and degludec versus liraglutide.

| Study | What differed between groups |
| --- | --- |
| [AWARD-4](https://pubmed.ncbi.nlm.nih.gov/26009229/#abstract) | Dulaglutide or glargine alongside mealtime lispro |
| [AWARD-6](https://pubmed.ncbi.nlm.nih.gov/25018121/#abstract) | Dulaglutide or liraglutide alongside metformin |
| [LEAD-5](https://pubmed.ncbi.nlm.nih.gov/19688338/#abstract) | Liraglutide, glargine or placebo alongside metformin and glimepiride |
| [Mathieu et al.](https://pubmed.ncbi.nlm.nih.gov/24443830/#abstract) | Added liraglutide or aspart while continuing degludec and metformin |
| [Rosenstock et al.](https://pubmed.ncbi.nlm.nih.gov/23746555/#abstract) | Added detemir or continued liraglutide and metformin alone |

## Batch 25, December 14, 2026

Starting from merge b300f18, twenty-six comparisons gained dedicated answers. All 45 indexable pairs involving exenatide or lixisenatide now have dedicated answers. The audit counts 518 dedicated answers and 277 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 45 of 276 metabolic pages.

Five abstract checks informed six comparisons. The revised exenatide versus lixisenatide page explains the noninferiority margin in GetGoal-X. The cardiovascular results from ELIXA and EXSCEL remain on their respective compound pages.

| Study | Interpretation |
| --- | --- |
| [GetGoal-X](https://pubmed.ncbi.nlm.nih.gov/23698396/#abstract) | The 24-week HbA1c comparison used a margin of 0.4 percentage points. |
| [GetGoal Duo-2](https://pubmed.ncbi.nlm.nih.gov/27222510/#abstract) | All groups continued glargine when researchers compared added lixisenatide with glulisine. |
| [Davies et al.](https://pubmed.ncbi.nlm.nih.gov/23275363/#abstract) | The exenatide and detemir groups had to meet both glucose and weight targets. |
| [Heine et al.](https://pubmed.ncbi.nlm.nih.gov/16230722/#abstract) | Exenatide and glargine showed different fasting and postmeal effects despite matching rounded HbA1c declines. |
| [Diamant et al.](https://pubmed.ncbi.nlm.nih.gov/25011946/#abstract) | Both groups continued glargine and metformin while adding exenatide or lispro. |

## Batch 26, December 14, 2026

Starting from merge ca1642a, twenty-two comparisons gained dedicated answers. All 66 indexable pairs involving adiponectin, leptin or resistin now have dedicated answers. The audit counts 540 dedicated answers and 255 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 23 of 276 metabolic pages.

Three human study abstracts describe these proteins as measured markers during insulin treatment. Their catalog records retain reference status.

| Study | Interpretation |
| --- | --- |
| [Herrmann et al.](https://pubmed.ncbi.nlm.nih.gov/23512415/#abstract) | Adiponectin fell over time without a detectable difference between aspart and regular human insulin groups. |
| [Makino et al.](https://pubmed.ncbi.nlm.nih.gov/27150701/#abstract) | The leptin-to-adiponectin ratio alone cannot identify which concentration changed. |
| [Zachariah et al.](https://pubmed.ncbi.nlm.nih.gov/21593292/#abstract) | Participants continued aspart during both basal insulin periods. Leptin was lower and resistin higher with detemir than with NPH. |

## Batch 27, December 14, 2026

Starting from merge 1741d95, twenty-three comparisons gained dedicated answers. All 276 indexable metabolic pairs now have dedicated answers. The audit counts 563 dedicated answers and 232 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct.

Three abstract checks informed four FGF21 comparisons, including revisions to the exenatide, glucagon and liraglutide pages. FGF21 remains a reference protein. The studies measured it as a marker.

| Study | Interpretation |
| --- | --- |
| [Murakami et al.](https://pubmed.ncbi.nlm.nih.gov/27212224/#abstract) | One patient with mitochondrial diabetes received liraglutide alongside glargine. The case cannot isolate either treatment effect. |
| [Samms et al.](https://pubmed.ncbi.nlm.nih.gov/35723225/#abstract) | The trial compared combinations that differed in more than one drug. |
| [Richter et al.](https://pubmed.ncbi.nlm.nih.gov/38631460/#abstract) | Plasma FGF21 did not rise after glucagon stimulation when insulin levels stayed constant in participants with overweight. |

## Batch 28, December 14, 2026

Starting from merge 6c27cdc, twenty-three comparisons gained dedicated answers. All 33 indexable pairs involving sermorelin or tesamorelin now have dedicated answers. The audit counts 586 dedicated answers and 209 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 100 of 153 growth hormone family pages.

The [sermorelin study](https://pubmed.ncbi.nlm.nih.gov/8772599/#abstract) treated 110 children and included 86 in the efficacy analysis. The [pooled tesamorelin trials](https://pubmed.ncbi.nlm.nih.gov/20554713/#abstract) measured visceral fat area and IGF-1 in adults with HIV. The IGF-1 and tesamorelin records share that citation because the trials measured IGF-1 as a marker.

## Batch 29, December 14, 2026

Starting from merge f2dd44a, twenty-two comparisons gained dedicated answers. All 33 indexable pairs involving GHRP-2 or GHRP-6 now have dedicated answers. The audit counts 608 dedicated answers and 187 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 78 of 153 growth hormone family pages.

The [GHRP-2 meal study](https://pubmed.ncbi.nlm.nih.gov/15699539/#abstract) measured intake at one meal in seven healthy men. The [GHRP-6 study](https://pubmed.ncbi.nlm.nih.gov/9509075/#abstract) measured peak growth hormone in people with macroprolactinomas. The comparisons distinguish those outcomes from long-term weight change and tumor progression.

## Batch 30, December 14, 2026

Starting from merge 1ac4485, twenty-two comparisons gained dedicated answers. All 33 indexable pairs involving hexarelin or ipamorelin now have dedicated answers. The audit counts 630 dedicated answers and 165 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 56 of 153 growth hormone family pages.

The [hexarelin volunteer study](https://pubmed.ncbi.nlm.nih.gov/15177700/#abstract) measured overnight growth hormone concentrations in seven people. The [ipamorelin trial](https://pubmed.ncbi.nlm.nih.gov/25331030/#abstract) found no statistically significant difference from placebo in time to the first tolerated solid meal after bowel resection. The [hexarelin receptor study](https://pubmed.ncbi.nlm.nih.gov/15361691/#abstract) examined rats, and the [ipamorelin release experiment](https://pubmed.ncbi.nlm.nih.gov/9849822/#abstract) used rat pituitary cells.

## Batch 31, December 15, 2026

Starting from merge 3c62cda, nineteen comparisons gained dedicated answers. All 33 indexable pairs involving AOD-9604 or HGH Fragment 176–191 now have dedicated answers. The audit counts 649 dedicated answers and 146 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 37 of 153 growth hormone family pages.

[AOD-9604](https://pubchem.ncbi.nlm.nih.gov/compound/71300630) starts with tyrosine. The [native segment](https://pubchem.ncbi.nlm.nih.gov/compound/16131230) starts with phenylalanine. Their other 15 residues match. The [body fat result in obese mice](https://pubmed.ncbi.nlm.nih.gov/11713213/#abstract) concerns AOD-9604. The [blood glucose observation in rats](https://pubmed.ncbi.nlm.nih.gov/645904/#abstract) concerns the synthetic peptide corresponding to the native sequence.

## Batch 32, December 15, 2026

Starting from merge 8a1ba30, fifteen comparisons gained dedicated answers. All 33 indexable pairs involving CJC-1295 or HGH now have dedicated answers. The audit counts 664 dedicated answers and 131 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 22 of 153 growth hormone family pages.

The [CJC-1295 trials](https://pubmed.ncbi.nlm.nih.gov/16352683/#abstract) measured IGF-1 as a marker in healthy adults. The CJC-1295 and IGF-1 records share that citation. After a single exposure, mean plasma growth hormone remained elevated for at least six days and mean plasma IGF-1 for 9 to 11 days. The [growth hormone replacement study](https://pubmed.ncbi.nlm.nih.gov/15292323/#abstract) followed 24 adolescents with growth hormone deficiency.

## Batch 33, December 15, 2026

Starting from merge 01ae644, twenty-two comparisons gained dedicated answers. All 153 indexable growth hormone family pairs now have dedicated answers. The audit counts 686 dedicated answers and 109 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct.

The [randomized acromegaly trial](https://pubmed.ncbi.nlm.nih.gov/24423324/#abstract) enrolled 358 patients. At month 12, 31.3% receiving long-acting pasireotide and 19.2% receiving long-acting octreotide met both hormone targets. Hyperglycemia-related adverse events occurred in 57.3% and 21.7%, respectively. The IGF-1 record shares the trial because normal IGF-1 was one of the two criteria for biochemical control.

## Batch 34, December 15, 2026

Starting from merge 9bfa1d3, nineteen comparisons gained dedicated answers. All 27 indexable pairs involving abaloparatide or parathyroid hormone now have dedicated answers. The audit counts 705 dedicated answers and 90 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 57 of 105 endocrine pages.

Sections 11 and 12.1 of the [Tymlos label](https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=712143d9-e21e-4013-bb3b-3426a21060a8&version=19) describe abaloparatide as a synthetic 34-residue PTHrP analog that activates the PTH1 receptor. Mature human parathyroid hormone contains 84 residues. The [ACTIVE trial](https://pubmed.ncbi.nlm.nih.gov/27533157/#abstract) compared abaloparatide with placebo for its primary fracture outcome and included an open-label teriparatide arm.

## Batch 35, December 15, 2026

Starting from merge 05b131c, nineteen comparisons gained dedicated answers. All 27 indexable pairs involving angiotensinogen or renin now have dedicated answers. The audit counts 724 dedicated answers and 71 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 38 of 105 endocrine pages.

[Angiotensin I](https://www.uniprot.org/uniprotkb/P01019/entry) spans positions 25–34 of the human angiotensinogen precursor. [Renin](https://www.uniprot.org/uniprotkb/P00797/entry) releases this ten-residue peptide in plasma. The comparisons distinguish the rate of angiotensin I formation from hormone concentrations, nighttime urination frequency and weekly parenteral support volume.

## Batch 36, December 15, 2026

Starting from merge 72d4eba, thirteen comparisons gained dedicated answers and the existing cosyntropin and desmopressin comparison was revised. All 27 indexable pairs involving either peptide now have dedicated answers. The audit counts 737 dedicated answers and 58 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct. Separate excerpts remain on 25 of 105 endocrine pages.

The [pneumonia analysis](https://pubmed.ncbi.nlm.nih.gov/30485501/#abstract) evaluated 635 patients. Cortisol responses to cosyntropin did not predict the effect of prednisone on time to clinical stability. In the [Japanese trial of 190 women](https://pubmed.ncbi.nlm.nih.gov/31397969/#abstract), the change in nighttime void count did not differ significantly from placebo (P = 0.0975). Desmopressin prolonged time to first awakening to void (P = 0.0257), a separate outcome.

## Batch 37, December 15, 2026

Starting from merge 2097727, twenty-five comparisons gained dedicated answers. All 105 indexable endocrine pairs now have dedicated answers. The audit counts 762 dedicated answers and 33 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct.

The [bone biopsy study](https://pubmed.ncbi.nlm.nih.gov/33618074/#abstract) reported increased FGF23 expression in trabecular bone after teriparatide. Six patients with WNT1 or PLS3 mutations had repeat biopsies. The FGF23 and teriparatide records share the citation and distinguish this tissue measurement from circulating FGF23 and fracture risk.

Section 12.1 of the Parsabiv, Linzess, Trulance and Gattex labels supports the receptor comparisons. The three intestinal peptides act through two different receptors. Linaclotide and plecanatide activate guanylate cyclase-C, while teduglutide binds GLP-2 receptors.

## Batch 38, December 15, 2026

Starting from merge 981483f, seventeen comparisons gained dedicated answers. All 21 indexable pairs involving DSIP or Selank now have dedicated answers. The audit counts 779 dedicated answers and 16 pages with entirely reused evidence paragraphs. All 797 descriptions and evidence blocks remain distinct.

The [1987 DSIP study](https://pubmed.ncbi.nlm.nih.gov/3622582/#abstract) reported improved nighttime sleep in 14 participants. The [1992 study](https://pubmed.ncbi.nlm.nih.gov/1299794/#abstract) found weak effects on recorded sleep in 16 participants and no change in subjective sleep quality. The [Selank anxiety study](https://pubmed.ncbi.nlm.nih.gov/18454096/#abstract) used medazepam as an active comparator. The [MRI study](https://pubmed.ncbi.nlm.nih.gov/32342318/#abstract) measured connectivity in healthy volunteers.

## Batch 39, December 15, 2026

Starting from merge ef99b6f, eighteen comparisons gained dedicated answers. Sixteen had entirely reused paragraphs. The other two paired Melanotan II with afamelanotide and setmelanotide. Their excerpts were distinct, so the reuse list alone missed them.

All 797 indexable pairs now have dedicated answers, distinct search descriptions and distinct evidence blocks. The comparison tests check each indexable pair for a question, a unique answer, a unique description and citations to both records. The audit measures editorial coverage. Search Console is needed to assess indexing.

The [Melanotan II pilot](https://pubmed.ncbi.nlm.nih.gov/8637402/#abstract) measured pigmentation in three volunteers. The [afamelanotide trials](https://pubmed.ncbi.nlm.nih.gov/26132941/#abstract) measured pain-free time in sunlight. The [setmelanotide trials](https://pubmed.ncbi.nlm.nih.gov/33137293/#abstract) measured weight change in specific genetic forms of obesity.
