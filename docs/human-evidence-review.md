# Human evidence review · December 16, 2026

At c613565, 46 profiles lacked a cited clinical finding. We searched PubMed by name, aliases and human study terms, then checked the measured molecule, specimen, population and reported values against primary abstracts. For SOD2 we also checked [Table 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC5470535/#t0010). This targeted review can miss studies.

The 42 new findings draw on 38 distinct papers. PubMed records matched the recorded DOIs where available and the editorial check flagged no papers. The 36 charts include null comparisons, measurements during treatment and genotype counts. A measured protein need not be the intervention. Shared papers can supply more than one endpoint. The profiles retain their structure-first layout and the trial index stays separate.

## Limits on the identity claims · 2026-12-17

The four profiles below still have no qualifying human result, so no clinical sentence was added. The identity claims now state that limit in place: the somatotropin fragment sequence, the 83-residue Long R3 deposit, the bovine des(1–3) sequence, and the mass-spectrometry identification of Ac-LKKTETQ. The existing rat, guinea pig, tracer, and fibroblast sentences already said they do not establish a human outcome.

## Four profiles without a qualifying result

- **hGH fragment 176–191**. [The cell study](https://pubmed.ncbi.nlm.nih.gov/35783198/) provides no patient endpoint. AOD-9604 is a distinct analogue.
- **IGF-1 LR3**. [Recombinant protein research](https://pubmed.ncbi.nlm.nih.gov/37261455/) did not establish a human outcome for this variant.
- **IGF-1 DES**. [The urinary assay](https://pubmed.ncbi.nlm.nih.gov/7536201/) grouped truncated variants. It cannot isolate des(1–3) IGF-I.
- **TB-500**. [Laboratory and animal data](https://pubmed.ncbi.nlm.nih.gov/38382158/) and [a retrospective report mentioning co-use](https://pubmed.ncbi.nlm.nih.gov/43122278/) gave no separate human outcome for TB-500.

## Profile decisions

The [study records](../src/lib/human-studies.ts) give group values, units and interpretation limits. Run `npm run --silent audit:charts` for current coverage.

| Profile | Primary paper | Chart or reason for text only |
| --- | --- | --- |
| KIT ligand | [35023029](https://pubmed.ncbi.nlm.nih.gov/35023029/) | Serum stem cell factor |
| Thrombopoietin | [15776003](https://pubmed.ncbi.nlm.nih.gov/15776003/) | Serum thrombopoietin on the first day of life |
| Brain-derived neurotrophic factor | [26548545](https://pubmed.ncbi.nlm.nih.gov/26548545/) | Serum BDNF by depression status |
| Nerve growth factor | [24793757](https://pubmed.ncbi.nlm.nih.gov/24793757/) | Mean serum nerve growth factor during mania |
| Prolactin | [27334805](https://pubmed.ncbi.nlm.nih.gov/27334805/) | Median serum prolactin at diagnosis |
| Relaxin-1 | [38739617](https://pubmed.ncbi.nlm.nih.gov/38739617/) | A result below assay detection does not establish absence. The maternal serum concentrations in the paper refer to relaxin-2. |
| Parathyroid hormone | [16902309](https://pubmed.ncbi.nlm.nih.gov/16902309/) | Serum parathyroid hormone at hospital admission |
| IGFBP-1 | [28143425](https://pubmed.ncbi.nlm.nih.gov/28143425/) | Serum IGFBP-1 in nasopharyngeal cancer |
| IGFBP-3 | [31218761](https://pubmed.ncbi.nlm.nih.gov/31218761/) | Serum IGFBP-3 in colorectal cancer |
| Fibroblast growth factor 1 | [33715934](https://pubmed.ncbi.nlm.nih.gov/33715934/) | The abstract gives no group estimates for FGF1. The numerical results for VEGF-A and IGF-2 concern different proteins. |
| Fibroblast growth factor 2 | [24793757](https://pubmed.ncbi.nlm.nih.gov/24793757/) | Mean serum FGF2 during mania |
| Anti-Müllerian hormone | [35477042](https://pubmed.ncbi.nlm.nih.gov/35477042/) | Serum anti-Müllerian hormone by diagnosis |
| Sex hormone-binding globulin | [23393169](https://pubmed.ncbi.nlm.nih.gov/23393169/) | SHBG at age ten by androgen receptor repeat length |
| Angiotensinogen | [42878585](https://pubmed.ncbi.nlm.nih.gov/42878585/) | Angiotensinogen across stages of liver disease |
| Renin | [20427490](https://pubmed.ncbi.nlm.nih.gov/20427490/) | Median direct renin concentration during atenolol use |
| Apolipoprotein A-I | [29447225](https://pubmed.ncbi.nlm.nih.gov/29447225/) | Serum apolipoprotein A-I in Friedreich ataxia |
| Apolipoprotein E | [9058415](https://pubmed.ncbi.nlm.nih.gov/9058415/) | Plasma ApoE relative to total protein |
| Thyroxine-binding globulin | [28579773](https://pubmed.ncbi.nlm.nih.gov/28579773/) | Plasma thyroxine-binding globulin in lung disease |
| Transthyretin | [31822765](https://pubmed.ncbi.nlm.nih.gov/31822765/) | Plasma transthyretin during cognitive follow-up |
| GM-CSF | [35974380](https://pubmed.ncbi.nlm.nih.gov/35974380/) | Mean serum GM-CSF before follow-up |
| Interleukin-3 | [37957650](https://pubmed.ncbi.nlm.nih.gov/37957650/) | Serum interleukin-3 in major depression |
| Neurotrophin-3 | [26548545](https://pubmed.ncbi.nlm.nih.gov/26548545/) | Serum neurotrophin-3 by depression status |
| Neurotrophin-4 | [25076171](https://pubmed.ncbi.nlm.nih.gov/25076171/) | No plasma group values. A [serum study](https://pubmed.ncbi.nlm.nih.gov/19081579/) found a different direction. |
| Placenta growth factor | [21401353](https://pubmed.ncbi.nlm.nih.gov/21401353/) | Placental growth factor by kidney function |
| Vascular endothelial growth factor B | [25001655](https://pubmed.ncbi.nlm.nih.gov/25001655/) | Serum VEGF-B in type 2 diabetes |
| Lactoferrin | [11791096](https://pubmed.ncbi.nlm.nih.gov/11791096/) | Median plasma lactoferrin in pediatric sepsis |
| Transferrin | [7781367](https://pubmed.ncbi.nlm.nih.gov/7781367/) | Mean serum transferrin in respiratory failure |
| Serum albumin | [27161531](https://pubmed.ncbi.nlm.nih.gov/27161531/) | Average serum albumin during prolonged seizures |
| Vitamin D-binding protein | [26121448](https://pubmed.ncbi.nlm.nih.gov/26121448/) | Serum vitamin D-binding protein by menopausal status |
| Myoglobin | [15379418](https://pubmed.ncbi.nlm.nih.gov/15379418/) | Myoglobin at admission for ketoacidosis |
| Neuroglobin | [30799305](https://pubmed.ncbi.nlm.nih.gov/30799305/) | Plasma neuroglobin in open-angle glaucoma |
| Catalase | [15295623](https://pubmed.ncbi.nlm.nih.gov/15295623/) | Red cell catalase activity in cataract patients |
| Superoxide dismutase 1 | [8981308](https://pubmed.ncbi.nlm.nih.gov/8981308/) | Mean serum copper-zinc SOD activity |
| Cardiac troponin I | [15379418](https://pubmed.ncbi.nlm.nih.gov/15379418/) | Cardiac troponin I at admission for ketoacidosis |
| Cardiac troponin T | [34151677](https://pubmed.ncbi.nlm.nih.gov/34151677/) | Median plasma high-sensitivity cardiac troponin T |
| Ferritin heavy chain | [25599955](https://pubmed.ncbi.nlm.nih.gov/25599955/) | Tissue staining and serum ferritin measure different things. The abstract gives no numerical expression values for the groups. |
| Ferritin light chain | [25599955](https://pubmed.ncbi.nlm.nih.gov/25599955/) | The abstract gives no separate numerical estimate for the light chain. Total serum ferritin cannot supply that value. |
| Mitochondrial ferritin | [12406866](https://pubmed.ncbi.nlm.nih.gov/12406866/) | These are ranges for stained cells. They cannot be interpreted as percentages of patients with anemia. |
| Hemoglobin alpha chain | [34951342](https://pubmed.ncbi.nlm.nih.gov/34951342/) | Alpha-globin genotypes in hemoglobin H disease |
| Hemoglobin beta chain | [37782073](https://pubmed.ncbi.nlm.nih.gov/37782073/) | Beta-globin variants in a hospital series |
| Superoxide dismutase 2 | [28649515](https://pubmed.ncbi.nlm.nih.gov/28649515/) | Mitochondrial SOD in skeletal muscle |
| Superoxide dismutase 3 | [12663605](https://pubmed.ncbi.nlm.nih.gov/12663605/) | Mean serum extracellular SOD in type 2 diabetes |

## Follow-up after PR #220

The follow-up retains the original findings above. A targeted PubMed search with serum units and patient terms and a review of available full texts yielded four charts. The catalog now has 119 profiles with charts, two with human findings in text only and four without a qualifying human finding.

| Profile | Source and decision |
| --- | --- |
| Relaxin-1 | [Simon et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC6558211/) report serum immunoassay means of 702 and 44 pg/mL in the abstract. Statistical methods specify 47 patients and 36 controls despite the ambiguous figure caption. The later mass spectrometry study raises specificity concerns. |
| FGF1 | [Sak et al., Table 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC8727211/#T2) report means of 37.94, 144.77 and 164.52 pg/mL for controls, pooled Child-Pugh A and B, and class C. These are independent groups. |
| Neurotrophin-4 | [Dmitrzak-Weglarz et al.](https://pubmed.ncbi.nlm.nih.gov/23221923/) report 34.7 and 58.4 pg/mL in serum. The restriction subtype overlaps the full patient group. The previous plasma study remains separate. |
| Mitochondrial ferritin | [Cazzola et al.](https://pubmed.ncbi.nlm.nih.gov/12406866/) give ranges of stained cell percentages. Each bar spans the two published endpoints. No midpoint or confidence interval was inferred. |

For heavy and light ferritin we reviewed [skin](https://pmc.ncbi.nlm.nih.gov/articles/PMC5011370/), [lymph node](https://pmc.ncbi.nlm.nih.gov/articles/PMC4750598/) and [marrow](https://pmc.ncbi.nlm.nih.gov/articles/PMC5758371/) studies. We could not verify paired chain-specific numerical estimates in the text or tables. We avoided reading approximate values from plotted images.

A narrower PubMed clinical trial search using patient or volunteer terms for hGH fragment 176–191, LR3 IGF-I, des(1–3) IGF-I and TB-500 found no qualifying results. The [TB-500 search hit](https://pubmed.ncbi.nlm.nih.gov/33318598/) concerned tuberculosis and a count of 500 patients. This screen cannot rule out unindexed studies.

## Six remaining profiles after PR #221

A broader PubMed search included H- and L-ferritin, isoferritins, subunits and tissue studies. [Koziorowski et al.](https://pubmed.ncbi.nlm.nih.gov/17275395/) measured both chains by ELISA in the substantia nigra. The two charts share the same 36 cases and controls. The abstract reports the following values in ng/mg. It does not specify the dispersion statistic.

| Chain | Parkinson’s disease (10) | Incidental Lewy bodies (6) | Controls (20) |
| --- | --- | --- | --- |
| Heavy | 534.2 ± 223.1 | 336.9 ± 87.7 | 374.8 ± 169.3 |
| Light | 52.5 ± 26.0 | 50.6 ± 11.5 | 97.9 ± 54.9 |

The earlier marrow findings remain separate. Neither chart estimates serum ferritin or a treatment effect. All 121 profiles with human findings now have a chart.

We also screened reports outside clinical trial indexing, including case reports, human specimens and analytical studies. The four remaining profiles link to the specific evidence limit.

- [TB-500](https://pmc.ncbi.nlm.nih.gov/articles/PMC13661421/) was one component of a combined treatment in three nerve injury cases. The report provides no isolated TB-500 outcome and cannot confirm equivalence to the catalog fragment.
- [Long R3 IGF-I](https://pubmed.ncbi.nlm.nih.gov/33587816/) and des(1–3) IGF-I were tested for detection after administration in rats.
- [Human urinary IGF-I](https://pubmed.ncbi.nlm.nih.gov/7536201/) measurements grouped N-terminal truncations together. The percentage cannot be assigned to des(1–3) IGF-I.
- [hGH fragment 176–191](https://pubmed.ncbi.nlm.nih.gov/35783198/) was tested in a breast cancer cell line. The human origin of the cells does not establish patient evidence.
