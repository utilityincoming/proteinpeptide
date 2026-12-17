# Citation audit · 2026-12-15

At 9cc72f9 all 382 cited claims were within the 180-day review window. Checking both source and passage URLs added three destinations. All 320 distinct URLs responded without broken or unconfirmed results. PubChem matched 46 property claims and 12 residue notations.

Run `python3 scripts/check_pubmed.py` to repeat the weekly NCBI EFetch check. All 175 article records matched the DOI index, including seven without a DOI. No retraction or expression of concern surfaced. Missing or duplicate records, DOI changes and retraction or concern flags fail the job. Corrections and updates generate review warnings.

## Correction review · 2026-12-15

We read five of the eleven notices and checked the corresponding study passages across six profiles.

- [SURPASS-6](https://pubmed.ncbi.nlm.nih.gov/37786396/) — The [Table 2 correction](https://pmc.ncbi.nlm.nih.gov/articles/PMC10603572/) swapped values for two individual dose groups. The [Table 3 correction](https://pmc.ncbi.nlm.nih.gov/articles/PMC11947962/) changed a discontinuation label. The insulin lispro and tirzepatide profiles cite pooled HbA1c changes of 2.1 and 1.1 percentage points for tirzepatide and lispro respectively. These match the abstract.
- [Survodutide diabetes trial](https://pubmed.ncbi.nlm.nih.gov/38095657/) — The [graphical abstract correction](https://pmc.ncbi.nlm.nih.gov/articles/PMC10904490/) concerned the wording of glucose-dependent insulin secretion. The semaglutide and survodutide profiles cite randomized enrollment and week 16 HbA1c results. Neither passage uses the corrected wording.
- [TESTS](https://pubmed.ncbi.nlm.nih.gov/39814420/) — The [BMJ notice](https://pmc.ncbi.nlm.nih.gov/articles/PMC12123687/) reports an update to trial data. PubMed gives a hazard ratio of 0.99 (95% CI 0.77–1.27) and the [archived article](https://pmc.ncbi.nlm.nih.gov/articles/PMC11780596/) gives 0.97 (0.76–1.24). Both report 127/542 deaths (23.4%) versus 132/547 (24.1%) at 28 days. The chart uses those rates.
- [Humanin](https://pmc.ncbi.nlm.nih.gov/articles/PMC33469/#sec6) — The [PNAS correction](https://pmc.ncbi.nlm.nih.gov/articles/PMC60143/) fixes the accession to AY029066 and limits what can be inferred about the origin of the cDNA and production of the peptide in vivo. The predicted 24-residue sequence and cultured-cell finding remain supported. We added the correction to the profile and limited the caveat to the original experiment. The later exercise study is independent.

The [BMJ abstract deposited with Crossref](https://api.crossref.org/works/10.1136/bmj-2024-082583) also reports 0.97 (0.76–1.24) for TESTS. On 2026-12-16 we verified the “Survival data” section of the [BMJ correction](https://pmc.ncbi.nlm.nih.gov/articles/PMC12123687/). It explicitly replaces 0.99 (0.77–1.27) with 0.97 (0.76–1.24) for 28-day mortality after follow-up data were recovered for nine participants. The citation notice now reports the corrected estimate.

## ACTIVE figure notice · 2026-12-17

The [JAMA notice](https://jamanetwork.com/journals/jama/fullarticle/2598747) of 24 January 2017 says Figure 3C, a Kaplan–Meier plot of major osteoporotic fractures, had data markers cut off one month early, and that the online supplement’s eFigure 2 legend now states a geometric mean of a ratio. The catalog claim states only that both active arms had fewer new morphometric vertebral fractures than placebo. The chart uses the trial registry’s new vertebral fracture counts. Neither uses Figure 3C. The notice stays on the profile so a reader can see what the correction changed.

## Pasireotide and survodutide notices · 2026-12-17

The [NEJM notice](https://www.nejm.org/doi/10.1056/NEJMx120051) of 23 August 2012 changes the Figure 1 legend and the discussion. The printed count of 61 patients with at least a 50% reduction in urinary free cortisol becomes 50 of 103 patients with either a normal level or at least a 50% reduction at month 6. The pasireotide sentence uses the median change of about 50% by month 2. It does not use that count.

The [survodutide notice](https://www.thelancet.com/journals/landia/article/PIIS2213-8587(25)00399-7/fulltext) of 17 December 2025 says row 11 of Table 3 should read 32 (10%) in the survodutide total column. The sentence and chart use the planned-treatment weight changes at 46 weeks. They do not use that row. Both notices stay on the profiles.

## Three notices still without the correction text

The Lancet page for AWARD-6 and the Nature page for the leptin note did not return the correction text. The PRISMS Department of Error page likewise did not. The catalog sentences use the published HbA1c estimates, the abstract’s description of the mouse phenotype, and the relapse counts that match Table 4 of the US prescribing information. Those sentences were left unchanged. Review dates remain unchanged.

| Paper PMID | Profile slugs | Correction PMID or journal reference |
| --- | --- | --- |
| [25018121](https://pubmed.ncbi.nlm.nih.gov/25018121/) | dulaglutide, liraglutide | Lancet. 2014 Oct 11:384(9951):1348 |
| [7984236](https://pubmed.ncbi.nlm.nih.gov/7984236/) | leptin | [Nature 374, 479 (1995)](https://www.nature.com/articles/374479a0) |
| [9820297](https://pubmed.ncbi.nlm.nih.gov/9820297/) | interferon-beta | Lancet 1999 Feb 20;353(9153):678 |

## Historical audit · 2026-12-13

The production catalog at 1aa5f92 contained 211 claims on 78 profiles and 185 distinct citation destinations after stripping fragments and preferring passage locators.

### What was checked

- All 94 distinct PubMed IDs from 103 PubMed links resolved through NCBI EFetch. The website returned an interstitial. Two additional full-text links matched the PMC identifiers on their PubMed records.
- The first author surname appeared in each corresponding citation. Six differences between citation year and issue year matched electronic publication years. Seven numerical flags across six studies reflected decimal punctuation, leading zeroes or numbers written as words. These checks screen for discrepancies and cannot establish that each conclusion follows from its source.
- All 90 available article DOIs matched Crossref and returned successful DOI handle lookups. PubMed supplied no DOI for 9820297, 34324435, 18454096 or 12195242. A null entry preserves that distinction.
- PubChem PUG REST returned all 50 requested CIDs. UniProt REST matched all ten accessions linked through browser entry pages. Other non-PubMed destinations returned HTTP 200. An HTTP response alone cannot verify a passage, a chemical identity or an approval decision.

### Updating the index

For each added PMID, fetch the MEDLINE record and match the article, authors, scope and dates. Read the DOI from PubmedData/ArticleIdList on the article itself. Reference lists may contain unrelated identifiers. Confirm the DOI through Crossref and the DOI resolver before editing src/lib/pubmed-dois.json. Use null only after confirming that PubMed supplies no DOI. For a new PMC link, check its full-text identifier against the same article and extend the integrity check.

Run npm run check:integrity and the production SEO suite. Keep passage verification dates separate from link checks. Review primary documents and product-specific regulatory decisions separately before changing claims or status.

## PRISMS follow-up · 2026-12-16

[PubMed](https://pubmed.ncbi.nlm.nih.gov/9820297/) cites The Lancet 353(9153), page 678. Crossref identifies the [Department of Error notice](https://doi.org/10.1016/S0140-6736(05)75483-0) on that page. The journal returned HTTP 403, so the correction’s scope remains unresolved. Retain the notice.

[Rebif US prescribing information](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c6fcb5d2-8fcd-44fa-a838-b84ee5f44f0f), version 27, Table 4, confirms the same group sizes and mean two-year relapse counts as PubMed. The chart uses 1.82 for 189 participants, 1.73 for 184 and 2.56 for 187 on placebo. The two sources report different percentage reductions. Omit those reductions pending review.
